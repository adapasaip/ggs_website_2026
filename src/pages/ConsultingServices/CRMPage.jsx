import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight, Home } from 'lucide-react';

const CRMPage = () => {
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
            <span className="text-gray-700 font-medium">Customer Relationship Management</span>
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
              Customer Relationship Management
            </h1>
            
            <div className="prose prose-lg max-w-none text-gray-700 space-y-6">
              <p>
                Our Customer Relationship Management offer Methodologies and Tools to optimize customer relationships by Integrating Marketing, Sales and Service in an Organized way. Our CRM solutions enable every customer interaction as an opportunity to make a new offer, improve retention, increase revenue, build loyalty and strengthen their brand. By providing a full 360-degree view of customers, the systems enable a consistent and continuous customer dialogue based on real-time information.
              </p>

              <p>
                Our solutions help derive customer interest across every channel or touch point while giving you true customer insight, along with the ability to act on that insight.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">Our Customized Solutions Help You</h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>Run campaigns that align with your customers interest & preferences</li>
                <li>Tightly integrate marketing across the channels</li>
                <li>Increase sales productivity & automation by providing customer insight</li>
                <li>Manage Marketing and Sales Resources more efficiently</li>
                <li>Turn contact centers into profit centers</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">Specific Solutions Across The CRM Domain</h2>
              
              <h3 className="text-xl font-semibold text-gray-800 mt-6">Sales Automation Solutions</h3>
              <p>
                Provides sales force automation and opportunity management capabilities that facilitate customer conversations by driving intelligence at automatic real time synchronization. A Key Planning data approach that enhances sales force productivity and effectiveness by enabling real-time synchronization and automated lead management.
              </p>

              <h3 className="text-xl font-semibold text-gray-800 mt-6">Marketing Solutions Across The Channels</h3>
              <p>
                Delivers inbound and outbound marketing capabilities that streamline the campaign process and create real-time customer profiles which can be analyzed to identify high-impact offers at the moment of customer interaction with an automated system to benefit comprehensive reporting and analysis leading to better cost saving and customer retention.
              </p>

              <h3 className="text-xl font-semibold text-gray-800 mt-6">Order Fulfillment To Customer Service</h3>
              <p>
                A solution for personalized contact center operations, giving customer service representatives a unified view of customers across all existing systems and empowering them to shorten call times and resolve issues on the first call.
              </p>

              <h3 className="text-xl font-semibold text-gray-800 mt-6">Customer Value Insight and Intelligence</h3>
              <p>
                Our Powerful real-time analytics drive personalized, customer-focused processes and offers, turning customer interactions into revenue opportunities across emails, phone calls and web inquiries.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">Key Benefits</h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>Convert every customer interaction into an opportunity to improve retention and increase revenue</li>
                <li>Build loyalty and strengthen brand through personalized engagement</li>
                <li>Enable consistent and continuous customer dialogue based on real-time information</li>
                <li>Derive customer interest across every channel or touch point</li>
                <li>360-degree customer view across all touchpoints</li>
                <li>Enhanced customer satisfaction and loyalty</li>
                <li>Improved sales productivity and revenue</li>
                <li>Better customer insight and targeting</li>
                <li>Streamlined marketing and sales processes</li>
                <li>Increased customer lifetime value</li>
                <li>More effective campaign management</li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default CRMPage;

