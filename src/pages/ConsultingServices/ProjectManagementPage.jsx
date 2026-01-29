import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight, Home } from 'lucide-react';

const ProjectManagementPage = () => {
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
            <span className="text-gray-700 font-medium">Project Management</span>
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
              Project Management
            </h1>
            
            <div className="prose prose-lg max-w-none text-gray-700 space-y-6">
              <h2 className="text-2xl font-bold text-gray-900">Gagellan Programme Management Office (PMO)</h2>
              <p>
                Gagellan PMO ensures we deliver projects aligned to the designated frameworks with highest standards of planning, quality and compliance at every stage. Our PMO engages proactively with running projects to establish vital communication and monitoring channels, to share knowledge and to ensure quality through regular interactions, site visits and workshops. Working with our PMO, you will have a structured and integrated program with heads-up planning and risks/issue management.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">Our PMO Benefits</h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>Achieve planned business value through controlled program execution</li>
                <li>A structured and integrated program with clear governance</li>
                <li>Heads-up planning with proactive risk and issue management</li>
                <li>"Finger on the pulse" reporting and control</li>
                <li>Consistency and efficiency, lowering the risk of program failure</li>
                <li>Reduced likelihood of regulatory and audit issues</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">Gagellan Program Management Services</h2>
              <p>
                Gagellan Program Management Services will successfully manage your business transformations. We deliver a consistent and repeatable model to help you achieve strategic objectives through business improvements to attain desired business outcomes and benefits.
              </p>

              <p>
                With our focused approach, cost-effective global network delivery model and fact-based management techniques, we continually ensure through our programs:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Planned business benefits delivery</li>
                <li>Envisioned business transformation</li>
                <li>Enhanced organizational capabilities</li>
                <li>Integrated business and IT strategies</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">Key Project Management Capabilities</h2>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>PMO Establishment & Optimization:</strong> Design and establish Program Management Office structures, governance frameworks, and processes aligned with your organization</li>
                <li><strong>Project Planning & Scheduling:</strong> Comprehensive project planning, resource allocation, scheduling, and baseline management for successful project execution</li>
                <li><strong>Risk & Issue Management:</strong> Identify, analyze, and mitigate project risks; manage issues and changes effectively to ensure project success</li>
                <li><strong>Portfolio Management:</strong> Strategic portfolio management, project selection criteria, prioritization, and optimization for maximum business value</li>
                <li><strong>Project Team Development:</strong> Project management training, competency development, and best practices implementation for continuous improvement</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">Our Project Management Team</h2>
              <p>
                Our Head of Project Management Group brings wide experience of delivering solutions for leading Investment Banks, Trade and analytics, Risk Management, Telecom and Ecommerce, Manufacturing and supply chain for Fortune 500 companies. He has lead multiple teams across various regions in Global projects. From Programme to Project Managers, our team is skilled, experienced and motivated by high-quality and precise delivery.
              </p>

              <p>
                Our programme and project management team consists of qualified practitioners with a wealth of industry standards and framework knowledge (AGILE, PRINCE2, APMP, MSP, CMMI, and ITIL) and proven successes in the most demanding sectors. Our team can help you design your project strategy, coach your staff or execute your delivery.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">Our Approach</h2>
              <p>
                The Project Management teams at Gagellan are typically deployed as part of a fully managed project or service and leverage Gagellan's wider business, technical and application expertise to deliver best in class results. However, our Project Managers and PMO are also available to our clients on an ad-hoc or individual assignment basis to supplement or compliment your incumbent project teams.
              </p>

              <p>
                We adapt and apply our technology expertise to your projects, always making sure that our flexible methodology complements and enhances your existing framework and standards.
              </p>

              <p>
                With experience and in depth knowledge of the methodologies and successful techniques for E-commerce, Banking and Financial segments, our Project Managers are able to evaluate and advise the right way to approach your project.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">Why Choose Gagellan for Project Management?</h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>Proven track record delivering complex programs for Fortune 500 companies</li>
                <li>Expert team with multiple industry certifications and global experience</li>
                <li>Flexible engagement models - full service or augmentation</li>
                <li>Comprehensive approach covering strategy, execution, and continuous improvement</li>
                <li>Cost-effective delivery with global resources</li>
                <li>Strong focus on quality, compliance, and business value realization</li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ProjectManagementPage;

