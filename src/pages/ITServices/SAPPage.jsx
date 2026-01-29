import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { CheckCircle2, Award } from 'lucide-react';
import Footer from '../../components/Footer';
import Breadcrumb from '../../components/Breadcrumb';

export default function SAPPage() {
  const capabilities = [
    {
      gif: '/images/ggsicons/conveyor-belt.gif',
      title: 'Supply Chain Management',
      description: 'Optimize procurement, inventory, and logistics operations'
    },
    {
      gif: '/images/ggsicons/service-tools.gif',
      title: 'Custom Development',
      description: 'Tailored SAP solutions for your specific business needs'
    },
    {
      gif: '/images/ggsicons/file-transfer.gif',
      title: 'Application Integration',
      description: 'Seamless integration with existing enterprise systems'
    },
    {
      gif: '/images/ggsicons/personnel.gif',
      title: 'Workforce Management',
      description: 'Optimize human resources and talent management'
    },
    {
      gif: '/images/ggsicons/report.gif',
      title: 'Business Intelligence',
      description: 'Advanced analytics and reporting capabilities'
    },
    {
      gif: '/images/ggsicons/global-solution.gif',
      title: 'Enterprise Portals & E-Commerce',
      description: 'Digital commerce and portal solutions'
    }
  ];

  const implementations = [
    'Business Blueprint - Define your business processes and requirements',
    'Implementation - Configure and deploy SAP systems',
    'Configuration - Customize solutions to match your workflows',
    'Integration - Connect SAP with other enterprise systems',
    'Ongoing Support - 24/7 technical and functional support',
    'Project Management - Expert project oversight and delivery'
  ];

  const advantages = [
    'SAP certified consulting team with proven track record',
    'Deep expertise in SAP implementation and customization',
    'Strategic consulting and systems integration capabilities',
    'Highly skilled consultants with 5+ years experience',
    'Industrial management background for better understanding',
    'Proven solutions across multiple industry sectors'
  ];

  const industries = [
    'Electronics OEM',
    'IT Companies',
    'Chemical & Utility',
    'Government Corporations',
    'Retail Chains',
    'Logistics Companies'
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <>
      <Helmet>
        <title>SAP Solutions | Gagellan - Enterprise Resource Planning</title>
        <meta
          name="description"
          content="Enterprise SAP consulting, implementation, and support services. Maximize ROI with our certified SAP consultants and proven implementation methodology."
        />
        <meta name="keywords" content="SAP, ERP, Enterprise Resource Planning, SAP implementation, SAP consulting, MySAP" />
        <meta property="og:title" content="SAP Solutions | Gagellan" />
        <meta
          property="og:description"
          content="Professional SAP consulting and implementation services for enterprise transformation"
        />
      </Helmet>

      <Breadcrumb />

      <main className="min-h-screen bg-gray-50 dark:bg-secondary-900">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-indigo-600 to-indigo-700 dark:from-indigo-900 dark:to-indigo-800 text-white py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                SAP Solutions
              </h1>
              <p className="text-lg md:text-xl text-indigo-100 max-w-3xl">
                Rapidly bring in the benefits of integrated technology with our comprehensive SAP consulting, implementation, and lifecycle support services. Expert guidance from planning to completion.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Overview Section */}
        <section className="py-16 md:py-24 bg-white dark:bg-secondary-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-8">
                End-to-End SAP Expertise
              </h2>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <p className="text-gray-700 dark:text-gray-300 text-lg mb-6">
                    We offer SAP Consulting, implementation and full lifecycle support helping our clients to rapidly bring in the benefits of integrated technology in stable and tested deployments.
                  </p>
                  <p className="text-gray-700 dark:text-gray-300 text-lg">
                    Our tremendous strength in SAP implementation and customization is complemented by our depth of experience in strategic consulting, systems integration and infrastructure management.
                  </p>
                </div>
                <div>
                  <p className="text-gray-700 dark:text-gray-300 text-lg mb-6">
                    From planning to completion, our consultants work with you to ensure your SAP solution is smoothly integrated to suit your business process and enable business growth.
                  </p>
                  <p className="text-gray-700 dark:text-gray-300 text-lg">
                    Leverage our skills to maximize the ROI of your SAP solution and achieve competitive advantage in your industry.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Gagellan Advantages */}
        <section className="py-16 md:py-24 bg-gray-50 dark:bg-secondary-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Gagellan Advantages
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400">
                Why leading companies choose Gagellan for SAP solutions
              </p>
            </motion.div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="grid md:grid-cols-2 gap-6"
            >
              {advantages.map((advantage, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="flex gap-4 bg-white dark:bg-secondary-800 p-6 rounded-lg shadow-lg"
                >
                  <Award className="w-6 h-6 text-indigo-600 dark:text-indigo-400 flex-shrink-0 mt-1" />
                  <p className="text-gray-700 dark:text-gray-300 text-lg">
                    {advantage}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Industry Sectors */}
        <section className="py-16 md:py-24 bg-white dark:bg-secondary-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-8 text-center">
                Industry Sectors We Serve
              </h2>
              <p className="text-center text-gray-600 dark:text-gray-400 text-lg mb-12">
                Our team has broad industry expertise, having developed successful solutions for a wide portfolio of sectors
              </p>
              <div className="grid md:grid-cols-3 gap-6">
                {industries.map((industry, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="bg-gradient-to-br from-indigo-50 to-blue-50 dark:from-indigo-900 dark:to-blue-900 p-8 rounded-lg shadow-lg text-center"
                  >
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                      {industry}
                    </h3>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Business Solutions */}
        <section className="py-16 md:py-24 bg-gray-50 dark:bg-secondary-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4 text-center">
                MySAP Business Suite Solutions
              </h2>
              <p className="text-center text-gray-600 dark:text-gray-400 text-lg">
                Our breadth of experience enables us to deliver the full range of solutions
              </p>
            </motion.div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {capabilities.map((capability, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="bg-white dark:bg-secondary-800 rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow"
                >
                  <img src={capability.gif} alt={capability.title} className="w-12 h-12 mb-4" />
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                    {capability.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    {capability.description}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Implementation Services */}
        <section className="py-16 md:py-24 bg-white dark:bg-secondary-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-12 text-center">
                SAP Implementation Services
              </h2>
              <p className="text-center text-gray-600 dark:text-gray-400 text-lg mb-12">
                Complete suite of traditional SAP implementation services for SAP R/3 and MySAP Business Suite solutions
              </p>
              <div className="grid md:grid-cols-2 gap-8">
                {implementations.map((impl, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex gap-4"
                  >
                    <CheckCircle2 className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                    <p className="text-gray-700 dark:text-gray-300 text-lg">
                      {impl}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Additional Services */}
        <section className="py-16 md:py-24 bg-gray-50 dark:bg-secondary-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                  SAP Upgrades
                </h3>
                <p className="text-gray-700 dark:text-gray-300 text-lg">
                  For customers considering SAP upgrades to Enterprise or other editions, we provide comprehensive upgrade services to ensure smooth transitions and minimize business disruption.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                  SAP Support on Demand
                </h3>
                <p className="text-gray-700 dark:text-gray-300 text-lg">
                  Zero entry cost SAP functional and technical support services, delivered via our 24x7 Help Desk. An ideal option to complement internal help desks. Comprehensive SAP Total Support.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 bg-gradient-to-r from-indigo-600 to-indigo-700 dark:from-indigo-900 dark:to-indigo-800 text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Maximize Your SAP Investment
              </h2>
              <p className="text-xl text-indigo-100 mb-8">
                Let our SAP experts help you achieve your business objectives with proven implementation and support.
              </p>
              <motion.a
                href="/contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-block bg-white text-indigo-600 px-8 py-3 rounded-lg font-bold hover:bg-indigo-50 transition-colors"
              >
                Schedule Consultation
              </motion.a>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

