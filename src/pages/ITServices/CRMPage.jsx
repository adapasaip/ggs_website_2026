import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { CheckCircle2, Award } from 'lucide-react';
import Footer from '../../components/Footer';
import Breadcrumb from '../../components/Breadcrumb';

export default function CRMPage() {
  const capabilities = [
    {
      gif: '/images/ggsicons/customer.gif',
      title: 'Campaign Management',
      description: 'Organize and execute targeted campaigns across multiple channels'
    },
    {
      gif: '/images/ggsicons/data-collection.gif',
      title: 'Segmentation & List Management',
      description: 'Create precise customer segments for personalized marketing'
    },
    {
      gif: '/images/ggsicons/lightning.gif',
      title: 'Real-time Offer Management',
      description: 'Deliver relevant offers at the right time to the right customers'
    },
    {
      gif: '/images/ggsicons/performance.gif',
      title: 'Sales Force Automation',
      description: 'Streamline sales processes and improve team productivity'
    },
    {
      gif: '/images/ggsicons/helpdesk.gif',
      title: 'Customer Service Excellence',
      description: 'Deliver exceptional support and resolve issues faster'
    },
    {
      gif: '/images/ggsicons/analytics.gif',
      title: 'Business Intelligence',
      description: 'Advanced analytics and reporting for customer insights'
    }
  ];

  const advantages = [
    'Industry-certified CRM consultants with proven track record',
    'Deep expertise in CRM implementation and customization',
    'Strategic consulting and customer experience optimization',
    'Highly skilled consultants with 5+ years experience',
    'Customer-focused approach for maximum adoption and ROI',
    'Proven solutions across multiple industry sectors'
  ];

  const implementations = [
    'CRM Strategy & Planning - Assess your business needs and CRM requirements',
    'System Selection & Configuration - Choose and configure the right CRM platform',
    'Data Migration - Seamlessly migrate existing customer data',
    'Integration & Connectivity - Integrate CRM with other business systems',
    'User Training & Adoption - Ensure team readiness and maximum utilization',
    'Ongoing Support & Optimization - Continuous improvement and technical support'
  ];

  const implementations_services = [
    'Customer Data Integration',
    'Sales Process Optimization',
    'Marketing Automation Setup',
    'Service & Support Portal Configuration',
    'Reporting & Analytics Framework',
    'Mobile & Field Service Solutions'
  ];

  const benefits = [
    'Align marketing resources to support organizational objectives',
    'Understand the returns on your marketing spend',
    'Accelerate marketing processes with increased visibility and control',
    'Drive customer demand with targeted marketing messages',
    'Identify and retain high-value customers with customer loyalty programs',
    'Establish a standard, streamlined marketing process with a central marketing platform'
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
        <title>CRM Solutions | Gagellan - Customer Relationship Management</title>
        <meta
          name="description"
          content="Strengthen customer relationships with our comprehensive CRM solutions. Reduce costs, improve decision-making, and drive customer loyalty with integrated CRM technology."
        />
        <meta name="keywords" content="CRM, Customer Relationship Management, Salesforce, CRM solutions, customer loyalty" />
        <meta property="og:title" content="CRM Solutions | Gagellan" />
        <meta
          property="og:description"
          content="Advanced CRM solutions to strengthen customer relationships and outperform competition"
        />
      </Helmet>

      <Breadcrumb />

      <main className="min-h-screen bg-gray-50 dark:bg-secondary-900\">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-cyan-600 to-cyan-700 dark:from-cyan-900 dark:to-cyan-800 text-white py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                CRM Solutions
              </h1>
              <p className="text-lg md:text-xl text-cyan-100 max-w-3xl">
                Strengthen customer relationships and outperform competition with our comprehensive CRM consulting, implementation, and support services. Expert guidance to transform customer engagement.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Overview Section */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">
                End-to-End CRM Expertise
              </h2>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <p className="text-gray-700 text-lg mb-6">
                    We offer comprehensive CRM consulting, implementation and full lifecycle support helping our clients strengthen customer relationships, reduce costs, and increase decision-making ability.
                  </p>
                  <p className="text-gray-700 text-lg">
                    Our tremendous strength in CRM implementation and customization is complemented by our depth of experience in customer experience optimization, marketing automation, and systems integration.
                  </p>
                </div>
                <div>
                  <p className="text-gray-700 text-lg mb-6">
                    From planning to completion, our consultants work with you to ensure your CRM solution is properly configured to drive demand and increase customer retention.
                  </p>
                  <p className="text-gray-700 text-lg">
                    Leverage our skills to maximize the ROI of your CRM solution and achieve competitive advantage through superior customer relationships and loyalty programs.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Gagellan Advantages */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Gagellan Advantages
              </h2>
              <p className="text-xl text-gray-600">
                Why leading companies choose Gagellan for CRM solutions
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
                  className="flex gap-4 bg-white p-6 rounded-lg shadow-lg"
                >
                  <Award className="w-6 h-6 text-cyan-600 flex-shrink-0 mt-1" />
                  <p className="text-gray-700 text-lg">
                    {advantage}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* CRM Capabilities */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 text-center">
                CRM Capabilities & Features
              </h2>
              <p className="text-center text-gray-600 text-lg">
                Comprehensive solutions to transform your customer relationships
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
                  className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow border-t-4 border-cyan-500"
                >
                  <img src={capability.gif} alt={capability.title} className="w-12 h-12 mb-4" />
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {capability.title}
                  </h3>
                  <p className="text-gray-600">
                    {capability.description}
                  </p>
                </motion.div>
              ))}}
            </motion.div>
          </div>
        </section>

        {/* Implementation Services */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">
                CRM Implementation Services
              </h2>
              <p className="text-center text-gray-600 text-lg mb-12">
                Complete suite of CRM implementation services for Salesforce, Microsoft Dynamics, and other leading platforms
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
                    <CheckCircle2 className="w-6 h-6 text-cyan-500 flex-shrink-0 mt-1" />
                    <p className="text-gray-700 text-lg">
                      {impl}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* CRM Solutions & Services */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 text-center">
                CRM Solutions & Services
              </h2>
              <p className="text-center text-gray-600 text-lg">
                Our breadth of experience enables us to deliver comprehensive CRM solutions across platforms
              </p>
            </motion.div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {implementations_services.map((service, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="bg-gradient-to-br from-cyan-50 to-blue-50 p-8 rounded-lg shadow-lg text-center"
                >
                  <h3 className="text-lg font-bold text-gray-900">
                    {service}
                  </h3>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Additional Services */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  CRM Optimization & Upgrades
                </h3>
                <p className="text-gray-700 text-lg">
                  For customers looking to optimize existing CRM systems or upgrade to new platforms, we provide comprehensive services to ensure smooth transitions, minimize business disruption, and maximize adoption rates.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  CRM Support & Managed Services
                </h3>
                <p className="text-gray-700 text-lg">
                  24x7 managed CRM support services delivered through our help desk. An ideal option to complement internal support teams. Comprehensive functional, technical, and strategic support to maximize your CRM value.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 bg-gradient-to-r from-cyan-600 to-cyan-700 dark:from-cyan-900 dark:to-cyan-800 text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Strengthen Your Customer Relationships
              </h2>
              <p className="text-xl text-cyan-100 mb-8">
                Let our CRM experts help you implement the right solution to drive customer loyalty and revenue growth.
              </p>
              <motion.a
                href="/contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-block bg-white text-cyan-600 px-8 py-3 rounded-lg font-bold hover:bg-cyan-50 transition-colors"
              >
                Schedule Consultation
              </motion.a>
            </motion.div>
          </div>
        </section>

        {/* Marketing Capabilities Section */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">
                Our Integrated CRM Solutions Help You Accomplish:
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
                {[
                  'Campaign Management',
                  'Segmentation and List Management',
                  'Real-time Offer Management',
                  'Marketing and Brand Management',
                  'Loyalty Management',
                  'E-marketing'
                ].map((capability, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.08 }}
                    viewport={{ once: true }}
                    className="flex items-start gap-3 bg-white p-4 rounded-lg shadow"
                  >
                    <CheckCircle2 className="w-5 h-5 text-cyan-600 flex-shrink-0 mt-0.5" />
                    <p className="text-gray-700 font-medium">{capability}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Strategic Benefits Section */}
        <section className="py-16 md:py-24 bg-cyan-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 text-center">
                Develop Effective Sales, Marketing & Customer Service Strategies
              </h2>
              <p className="text-center text-gray-600 mb-12 text-lg max-w-3xl mx-auto">
                Our CRM solutions enable you to build comprehensive strategies that drive revenue and customer satisfaction
              </p>
              <div className="grid md:grid-cols-2 gap-8">
                {[
                  {
                    title: 'Resource Alignment',
                    description: 'Align marketing resources to support organizational objectives and strategic priorities'
                  },
                  {
                    title: 'ROI Visibility',
                    description: 'Understand the returns on your marketing spend with comprehensive analytics and reporting'
                  },
                  {
                    title: 'Process Acceleration',
                    description: 'Accelerate marketing processes with increased visibility and control across channels'
                  },
                  {
                    title: 'Demand Generation',
                    description: 'Drive customer demand with targeted marketing messages based on customer insights'
                  },
                  {
                    title: 'Customer Retention',
                    description: 'Identify and retain high-value customers with customer loyalty programs and personalized engagement'
                  },
                  {
                    title: 'Standardized Processes',
                    description: 'Establish a standard, streamlined marketing process with a central marketing platform'
                  }
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.08 }}
                    viewport={{ once: true }}
                    className="bg-white p-6 rounded-lg border border-cyan-200"
                  >
                    <h3 className="text-xl font-bold text-cyan-600 mb-3">{item.title}</h3>
                    <p className="text-gray-700">{item.description}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">
                Additional Benefits of Our CRM Solutions
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex gap-4"
                  >
                    <CheckCircle2 className="w-6 h-6 text-cyan-500 flex-shrink-0 mt-1" />
                    <p className="text-gray-700 text-lg">
                      {benefit}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>


      </main>

      <Footer />
    </>
  );
}

