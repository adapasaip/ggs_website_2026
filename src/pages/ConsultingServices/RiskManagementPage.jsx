import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight, Home } from 'lucide-react';

const RiskManagementPage = () => {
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
            <span className="text-gray-700 font-medium">Risk Management</span>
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
              Risk Management
            </h1>
            
            <div className="prose prose-lg max-w-none text-gray-700 space-y-6">
              <p>
                Volatile markets, corporate irregularities and trading catastrophes have rapidly increased the need for more rigorous banking operational control. Conventional risk systems are poorly equipped to capture the complexities of inter-relationships between various risk types across geographies, departments and lines of business. Capping this, the new Basel II Capital Accord is forcing banks to implement comprehensive Risk Management systems enabling success and survival.
              </p>

              <p>
                Our domain knowledge of Basel II services comprehensively covers operational risk management, credit risk service and technology services. We provide an integrated framework for assessing enterprise risk drivers that incorporate all relevant analysis methods to measure risk through approaches suggested in the new accord, along with practices that go beyond the scope of regulatory risk management. The solution is geared to help you understand operational risk exposure at the corporate level by consolidating pertinent risk factors into a single, verifiable view.
              </p>

              <p>
                A significant number of our clients have improved financial performance through: Improvements in productivity, Reduced requirement for capital allocation, and Better management of risk.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">Our Risk Management Portfolio</h2>
              <p>
                Gagellan adds value to customers and generates returns for shareholders by taking and managing risk in line with strategy and within risk appetite. Risk management is the set of end-to-end activities through which we make risk-taking decisions and we control and optimise the risk-return profile of the bank. It is a bank-wide activity and starts right at the front-line.
              </p>

              <p>
                Effective risk management is central part of our financial and operational management services for our clients and fundamental to our ability to generate profits consistently and maximise the interests of stakeholders.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">Our Risk Management Consulting Solutions</h2>
              <p>
                Gagellan Risk Management Consulting Solutions for capital markets span the full range of participants including sell-side, buy-side and market infrastructure. Our solution accelerators for pricing models and risk frameworks help you with competitive differentiation and adopt more effective and efficient risk management practices.
              </p>

              <p>
                Our Risk Management Consulting Services help you prepare for, navigate and manage risks in today's complex business environment. Our areas of expertise cover the major risk management areas such as credit, market, liquidity and operational risk and specific areas such as collateral management and risk analytics. Some of our core solutions include niche customized services to investment banks and Trading Companies.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">Our Risk Management Principles for Capital Markets</h2>
              
              <h3 className="text-xl font-semibold text-gray-800 mt-6">Balancing Risk and Return</h3>
              <p>We take risk in line with the requirements of stakeholders. We take risk within our risk appetite, consistent with our approved strategy. We avoid taking risks which have a material probability of causing financial distress to the Group or its clients or customers.</p>

              <h3 className="text-xl font-semibold text-gray-800 mt-6">Responsibility</h3>
              <p>We take individual responsibility to ensure risk-taking is disciplined and focused, particularly within our area of authority. We take account of our social responsibilities and our commitments to customers in taking risk to produce a return.</p>

              <h3 className="text-xl font-semibold text-gray-800 mt-6">Accountability</h3>
              <p>We only take risk within agreed authorities and where there is appropriate infrastructure and resource. We make sure risk-taking is transparent, controlled and reported.</p>

              <h3 className="text-xl font-semibold text-gray-800 mt-6">Anticipation</h3>
              <p>We seek to anticipate material future risks and ensure awareness of all known risk. We seek to achieve competitive advantage through efficient and effective risk management and control.</p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">Risk Management Approach</h2>
              <p>
                For us Risk management is the set of end-to-end activities through which we control and optimise the risk-return profile of the Client. Our approach can be grouped into six inter-dependent risk management process categories:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>PLAN:</strong> Set risk appetite in line with strategic objectives within our framework</li>
                <li><strong>INFORM:</strong> Identify, measure and monitor all material risks</li>
                <li><strong>CONTROL:</strong> Set parameters to keep our risk profile within risk appetite</li>
                <li><strong>ORIGINATE:</strong> Structure and book transactions</li>
                <li><strong>OPTIMISE:</strong> Balance risk and return to best effect</li>
                <li><strong>COMMUNICATE:</strong> Influence, interpret and demonstrate compliance with external stakeholder requirements relating to risk management</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">Risk Management Enablers</h2>
              <ul className="list-disc pl-6 space-y-3">
                <li><strong>Risk Culture:</strong> We remain conscious of the uncertainty of business outcomes and disciplined in our assessment and clients management of that uncertainty. We encourage risk taking within controlled boundaries where the expected rewards exceed the expected cost of that risk.</li>
                <li><strong>People & Skills:</strong> We value the skills and experience of our people as a major contributor to the effectiveness of our risk management processes. We expect our business managers to achieve defined standards in their understanding of risk.</li>
                <li><strong>Infrastructure:</strong> We maintain our physical and systems infrastructure to ensure it is reliable and fit for purpose, recognizing that failures can have very serious consequences.</li>
                <li><strong>Information & Data Quality:</strong> We recognize the importance of making available, timely, complete and accurate information that will underpin the quality of our risk management decision.</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">Key Risk Management Services</h2>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Enterprise Risk Management Framework:</strong> Design and implement comprehensive ERM frameworks aligned with ISO 31000 and regulatory requirements</li>
                <li><strong>Credit & Operational Risk:</strong> Assess and manage credit risk, operational risk, and implement mitigation strategies</li>
                <li><strong>Basel II & III Compliance:</strong> Implement capital adequacy calculations, and regulatory reporting</li>
                <li><strong>Risk Analytics & Reporting:</strong> Advanced risk analytics, scenario modeling, stress testing, and comprehensive risk reporting dashboards</li>
                <li><strong>Compliance & Governance:</strong> Establish compliance frameworks, governance structures, and processes to meet regulatory requirements</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">Key Benefits</h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>Improvements in productivity and operational efficiency</li>
                <li>Reduced requirement for capital allocation</li>
                <li>Better management of risk across the organization</li>
                <li>Compliance with regulatory requirements</li>
                <li>Enhanced competitive advantage through effective risk management</li>
                <li>Better financial performance and profitability</li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default RiskManagementPage;

