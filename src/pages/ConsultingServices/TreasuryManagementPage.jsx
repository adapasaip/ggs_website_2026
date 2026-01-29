import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight, Home } from 'lucide-react';

const TreasuryManagementPage = () => {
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
            <span className="text-gray-700 font-medium">Treasury Management</span>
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
              Treasury Management
            </h1>
            
            <div className="prose prose-lg max-w-none text-gray-700 space-y-6">
              <p>
                Gagellan Global Solutions for Treasury Management covers important markets like forex, money, equity and related instruments. The solution helps you as a banking institution to automate and simplify routine functions such as cash management, and increases automation levels in trade finance. You can now gain online real-time access to current and historical investment data with straightforward monitoring of currency exposures, interest rates and liquidity across the enterprise.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">Key Features and Benefits</h2>
              <p>
                The benefits from these solutions include online real-time access to current and historical investment data, debt and derivative accounting, management information and a wide array of instrument coverage. The key features of these solutions include interfaces to pricing vendors, trade order management systems, general ledger and asset/liability systems, custodial reconciliation, ad hoc reporting with accounting and management reporting tools, complete download and export of market information data.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">Comprehensive Coverage</h2>
              <p>
                Our solutions offer banks a complete package designed to process and analyse all activities related to Treasury and Instruments coverage including:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Dollar Rolls</li>
                <li>Equities</li>
                <li>FX – spot, swap, forwards and options</li>
                <li>Fixed and floating rate instruments</li>
                <li>Interest rate swaps, caps and floors</li>
                <li>Money Markets</li>
                <li>Multi-currency accounting and reporting</li>
                <li>TBA coverage</li>
                <li>More than 70 methods of calculating accruals and amortizations</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">Strategic Treasury Decision Making</h2>
              <p>
                Gagellan Global Solutions help your bank make sound Treasury Decisions providing you greater profitability on a diversified portfolio of Debt, Investment and Derivative Instruments. Our comprehensive approach enables better visibility, control, and optimization of your treasury operations.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">Our Treasury Management Solutions</h2>
              <p>
                Our Treasury Management solutions provide organizations with comprehensive tools and capabilities to manage cash flow, liquidity, and treasury operations effectively:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Cash Flow Management:</strong> Implement cash flow forecasting, monitoring, and optimization strategies to maintain optimal liquidity</li>
                <li><strong>Liquidity Management:</strong> Develop liquidity strategies, manage working capital, and ensure adequate cash reserves for operational needs</li>
                <li><strong>Treasury Operations Automation:</strong> Automate treasury operations including payments, collections, reconciliation, and reporting</li>
                <li><strong>Foreign Exchange & Market Risk:</strong> Develop FX strategies, hedge market risks, and manage financial exposures across global operations</li>
                <li><strong>Treasury Analytics & Reporting:</strong> Comprehensive treasury dashboards, analytics, and reporting for financial visibility and decision-making</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">Key Capabilities</h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>Real-time cash management and visibility across all banking channels</li>
                <li>Automated trade execution and processing</li>
                <li>Comprehensive risk analytics and reporting</li>
                <li>Multi-currency support and accounting</li>
                <li>Integration with pricing and valuation systems</li>
                <li>Liquidity management and forecasting</li>
                <li>Counterparty and concentration risk monitoring</li>
                <li>Regulatory reporting and compliance capabilities</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">Strategic Benefits</h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>Enhanced profitability through optimized portfolio management</li>
                <li>Reduced operational risk and costs</li>
                <li>Improved decision-making with real-time data and analytics</li>
                <li>Better regulatory compliance and reporting</li>
                <li>Increased efficiency in cash management operations</li>
                <li>Greater visibility into treasury performance and exposures</li>
                <li>Effective management of multiple currencies and instruments</li>
                <li>Streamlined reconciliation and settlement processes</li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default TreasuryManagementPage;

