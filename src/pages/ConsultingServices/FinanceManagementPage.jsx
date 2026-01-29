import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight, Home } from 'lucide-react';

const FinanceManagementPage = () => {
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
            <span className="text-gray-700 font-medium">Finance Management</span>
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
              Finance Management
            </h1>
            
            <div className="prose prose-lg max-w-none text-gray-700 space-y-6">
              <p>
                We help organizations compete more effectively with better insight into Financials & Transform Financial Management into a dependable, efficient process. Our IT solutions for Financial Management help you make more informed decisions, set a competitive direction for your Business and plan for the future based on solid intelligence. These solutions help control your Finances and simultaneously grow your Business by raising the visibility of Financial metrics and the effectiveness of Financial Management, Financial forecasting and Accounting throughout your Organization.
              </p>

              <p>
                The Financial Management solutions provide your organization the tools to keep your Organization's Financial Operations and Performance on track. They are designed to help people work efficiently, focus on tasks that add the most value and collaborate productively & help establish a firm foundation for realizing the potential of your business through strong, manageable growth.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">Our Finance Management Solutions</h2>
              <p>
                Our comprehensive finance management solutions include:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Financial Planning & Analysis:</strong> Develop comprehensive financial plans, budgeting frameworks, and forecasting models for strategic financial management</li>
                <li><strong>ERP & Accounting System Implementation:</strong> Implement enterprise resource planning and accounting systems (SAP, Oracle, NetSuite) tailored to your financial processes</li>
                <li><strong>Management Accounting & Reporting:</strong> Design and implement management accounting frameworks, KPIs, and reporting dashboards for financial visibility</li>
                <li><strong>Cost Management & Optimization:</strong> Identify cost reduction opportunities, optimize spending, and improve financial efficiency across operations</li>
                <li><strong>Treasury & Cash Management:</strong> Optimize cash flow, liquidity management, working capital optimization, and treasury operations</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">Key Benefits of Our Financial Management Solutions</h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>Automation and efficiencies help to accelerate and simplify financial management at many levels</li>
                <li>Bring formerly disparate sources of information into a single view and help to ensure that the right people can take action</li>
                <li>Reducing the time for monthly closes, shortening the accounts receivable wait, invoicing with greater accuracy and increasing return on investments</li>
                <li>Financial solutions integrated with other business-software tools you already use to help increase the reach and relevance of your technology investments</li>
                <li>Make financial information available on the company's extranet with security enhancements to promote privacy for auditors or board members</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">What Your Organization Can Achieve</h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>Achieve integrated budgeting, planning and cost related data</li>
                <li>Derive total cost of ownership and cost consolidations</li>
                <li>Improve ability to estimate projects</li>
                <li>Automate project fulfillment processes</li>
                <li>Meet compliance requirements through improved reporting</li>
                <li>Achieve lifecycle tracking of asset, project and Business service costs</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">IT Spend Management</h2>
              <p>
                Simultaneously our IT spend Management tools enable your IT organization to perform functions such as IT portfolio management, service costing and IT accounting. These tools help maintain control and visibility over IT investments while aligning them with business objectives. With these solutions, you can:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Achieve integrated budgeting, planning and cost related data for IT operations</li>
                <li>Derive total cost of ownership and cost consolidations across technology investments</li>
                <li>Improve ability to estimate IT projects and resources</li>
                <li>Automate IT project fulfillment processes</li>
                <li>Meet compliance requirements through improved IT reporting</li>
                <li>Achieve lifecycle tracking of IT assets, projects and business service costs</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">Strategic Financial Management Benefits</h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>Better insight into financial performance and trends</li>
                <li>Improved decision-making with real-time financial data</li>
                <li>Enhanced financial control and compliance</li>
                <li>Reduced financial close time</li>
                <li>Improved cash flow visibility and management</li>
                <li>Cost optimization opportunities identified and realized</li>
                <li>Strategic alignment of financial and business objectives</li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default FinanceManagementPage;

