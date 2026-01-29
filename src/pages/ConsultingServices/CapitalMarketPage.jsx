import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight, Home } from 'lucide-react';

const CapitalMarketPage = () => {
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
            <span className="text-gray-700 font-medium">Capital Market Solutions</span>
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
              Capital Market Solutions
            </h1>
            
            <div className="prose prose-lg max-w-none text-gray-700 space-y-6">
              <p>
                We provide complete end to end trade pricing, capture and processing platform, catered for the Institutional Banking Business using Murex, Calypso, SunGard Front Arena, MISYS Kondor for trading processes like:
              </p>

              <ul className="list-disc pl-6 space-y-2">
                <li>Trade Lifecycle Management</li>
                <li>Risk Management & Compliance</li>
                <li>P&L and Cash Management</li>
                <li>Confirmations and Settlements</li>
                <li>Accounting Module</li>
                <li>Front Office Function & Trade Management Solutions</li>
                <li>Pre-Trade and Post-Trade Solution encompasses the whole pre-trade sequences and triggering of post-trade workflows</li>
                <li>Upstream and downstream interfaces, real-time and end of day</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">Our Business Consulting in Capital Market Products</h2>
              
              <h3 className="text-xl font-semibold text-gray-800 mt-6">Interest Rate Derivatives</h3>
              <p>Interest Rate Swaps, Cross Currency Swaps, Caps/Floors, FRAs, Inflation Swaps, Total Return Swaps, Exchange Traded Futures & Options, Swaptions, Bond Options.</p>

              <h3 className="text-xl font-semibold text-gray-800 mt-6">Credit Products</h3>
              <p>Credit Default Swaps (single name + basket), Credit-linked Notes, Credit Default Obligations.</p>

              <h3 className="text-xl font-semibold text-gray-800 mt-6">Securities</h3>
              <p>Discount securities, Fixed Bonds, FRNs, Callable Bonds, Hybrid structures.</p>

              <h3 className="text-xl font-semibold text-gray-800 mt-6">Funding</h3>
              <p>Bond Repos, Term Loan/Deposits, At Call Deposits. Cashflow Profiles from Other Systems.</p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">Upstream Real-Time Integrations on Trade Platforms</h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>Real-time Rates: Bloomberg Managed B-Pipe</li>
                <li>Real-time STP Futures/Options: UBS, Bloomberg VCON</li>
                <li>Real-time STP Fixed Income: Yieldbroker, MarketAxess, Bloomberg TOMS, Tradeweb</li>
                <li>Real-time Derivatives: Markitwire</li>
                <li>Real-time Customer Information: CRM</li>
                <li>Collateral Management: CAMS</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">Downstream Real-Time Integrations on Trade Platforms</h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>Real-time Credit Checks</li>
                <li>EOD Credit Risk: Credit Riskwatch</li>
                <li>Market Risk: Market Riskwatch for VaR Calculations and Structural Risk Reporting</li>
                <li>Settlements & Confirmations: SWIFT</li>
                <li>Treasury Management: Liquidity reporting, Asset/Liability Management</li>
                <li>Finance: Oracle GL, P&L attribution</li>
                <li>Reconciliations & Data Analytics</li>
                <li>Regulatory Reporting & Compliance: AML, BASEL II, BASEL III</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">Gagellan Front Office Functions & Trade Management Solutions</h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>Trade Insertions for Different Product Types & Unique Trade Characteristics</li>
                <li>Trade Structures (External / Internal / Inter-entity)</li>
                <li>Viewing Market Value / P&L for different Product Types</li>
                <li>Viewing Market & Historical Data</li>
                <li>Rate Curves & Assignments</li>
                <li>Viewing & Managing Risk</li>
                <li>Trade Workflow & Statuses</li>
                <li>Trade Management & Market Operations in Murex and Example Transaction Workflows</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">Gagellan Advantages</h2>
              <p>Our Capital Market Solutions ensure success of a growth strategy with our critical capabilities being:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Effectively execute delivery of scalable technology platforms and processes</li>
                <li>Development of Trade and New Branch setup with "In a Box" approach</li>
                <li>Identify new areas for revenue growth through business transformation</li>
                <li>Drive customer acquisition and retention through digital delivery channels, analytics, mobility, and social media</li>
                <li>Achieve compliance with regulations in an efficient and cost-effective way</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">Our Project Scope</h2>
              <p>Our scope delivers the Trade Management products, operational and infrastructure capabilities build-up to support your expansion strategy or branch setups to cover the below:</p>
              
              <h3 className="text-xl font-semibold text-gray-800 mt-6">Products</h3>
              <p>Deliver product capabilities to be able to trade in local currencies.</p>

              <h3 className="text-xl font-semibold text-gray-800 mt-6">Systems</h3>
              <p>Build & integrate product systems to all regulatory & internal systems.</p>

              <h3 className="text-xl font-semibold text-gray-800 mt-6">Infrastructure</h3>
              <p>Implement branch infrastructure rollout with branch being a spoke in the Hub & Spoke model.</p>

              <h3 className="text-xl font-semibold text-gray-800 mt-6">Processes</h3>
              <p>Provide technology to meet regulatory requirements for local currency settlement and clearing.</p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">Trade Capture & Processing</h2>
              <p>The projects involve standardising the front-end Trade Capture Systems (TCS) under an agile technology environment. TCS's will be loosely coupled, through an Enterprise Service Business, to meet your requirements:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Confirmations service (SOX control)</li>
                <li>Official P&L reporting platform (SOX control) supplied to centralised gateway for Finance</li>
                <li>Business Activity Monitor (BAM) for Operational control to monitor specific desks/products transactions</li>
                <li>Real-time highlighting of processing errors for user rectification prior to close of business</li>
                <li>Operationalized daily sign-off control</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">Pre-Trade & Post-Trade Workflows</h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>Pre-Trade sequences to apply automatic rules during deal pricing & booking</li>
                <li>Post-Trade workflow automatically initiated whenever an object is inserted</li>
                <li>Deal booking encompasses the whole pre-trade sequences and triggering of post-trade workflows</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">Trade Data Migration</h2>
              <p>Provision of various functionalities not impacting the migration:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Stand-alone Data Dictionary with tool to automate formula execution for testing purposes</li>
                <li>Dependency detection script to find dependencies between Data Dictionary objects</li>
                <li>Flexible import/export of formulae and workflows by command line</li>
                <li>Configuration file allowing selecting objects to be imported/exported without need to restart</li>
                <li>New cache for data dictionary formulae execution using widely used Java distributed cache</li>
                <li>Fast, lightweight, simple execution</li>
                <li>New transformation language based on freemarker technology</li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default CapitalMarketPage;

