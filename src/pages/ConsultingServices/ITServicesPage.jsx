import React from 'react';
import { motion } from 'framer-motion';

const ITServicesPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <div className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              IT Services
            </h1>
            
            <div className="prose prose-lg max-w-none text-gray-700 space-y-6">
              <p>
                We provide integrated IT solutions for business, technology and process on a global delivery platform with rich domain experience and expertise to help our clients improve business processes and implement IT solutions for tangible business results.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">Applications Management Services</h2>
              <p>
                Our Applications Management Services facilitate seamless integration for globally diversified & distributed enterprises. With rich domain experience & expertise we help our clients to improve business processes and implement IT solutions for tangible business results. We do provide comprehensive application development along with customized software implementations, and maintenance of IT Applications.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">Data Management</h2>
              <p>
                Our Data Analytics & Data Warehousing solutions provide our clients with wide range of reporting capabilities necessary to make informed strategic decisions in the ever-evolving business scenarios. We assist our clients to build scalable Data Warehouses & Business Intelligence for a continual process of reporting analysis & market understandings.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">Infrastructure Management</h2>
              <p>
                We help our clients to build an Infrastructure Management environment that reduces IT complexity, automate and support desired performance and service level agreements. The focus is to resolve problems and ensure business continuity with reduced cost & organizational risk. Our solutions ensure increased organizational planning & productivity with reduced downtime & increase value of IT to the business.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">Specialized IT Services</h2>
              
              <h3 className="text-xl font-semibold text-gray-800 mt-6">Business Intelligence & Life Sciences</h3>
              <p>
                Gagellan's Business intelligence services help monitor the diverse and complex environments of Pharmaceutical & Biotechnology companies. We offer a comprehensive set of Business Intelligence services to help clients harness structured data to improve decision-making, financial management, regulatory compliance and customer service.
              </p>

              <h3 className="text-xl font-semibold text-gray-800 mt-6">Salesforce Analytics</h3>
              <p>
                Our Salesforce Analytics services include solutions around promotion optimization, Sales Force Planning, Sales Force Effectiveness and Implementation of the right solutions. Our team of domain experts, statisticians, consultants and analysts can help organizations effectively measure the Sales team performance.
              </p>

              <h3 className="text-xl font-semibold text-gray-800 mt-6">Manufacturing & Supply Chain</h3>
              <p>
                We believe that enterprise wide optimization of manufacturing and supply chains is key to leaner cost structure. We bring in deep insights into Manufacturing Operations, Pharma Supply Chain & Laboratory Automation, clinical supplies management, Inventory and warehouse management solutions and ERP implementations.
              </p>

              <h3 className="text-xl font-semibold text-gray-800 mt-6">Information Management</h3>
              <p>
                We have experts in all areas of information management with points of view on the latest trends and developments. We offer a full range of services to harness structured and unstructured data, present it to users via portals and ensure that the underlying data is managed properly.
              </p>

              <h3 className="text-xl font-semibold text-gray-800 mt-6">Business Process Management</h3>
              <p>
                Business process management (BPM) is a management approach focused on aligning all aspects of an organization with the wants and needs of clients. It is a holistic management approach that promotes business effectiveness and efficiency while striving for innovation, flexibility and integration with technology.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">Key Benefits</h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>Improved business processes and operational efficiency</li>
                <li>Tangible business results through technology enablement</li>
                <li>Reduced IT complexity and costs</li>
                <li>Enhanced decision-making through better insights</li>
                <li>Seamless integration across global operations</li>
                <li>Improved compliance and risk management</li>
                <li>Better visibility into business performance</li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ITServicesPage;
