import React from 'react';
import ServiceDetailTemplate from '../../components/ServiceDetailTemplate';

const ManufacturingIndustryPage = () => {
  return (
    <ServiceDetailTemplate
      title="Manufacturing"
      breadcrumbPath="By Industry"
      overview="Smart manufacturing and Industry 4.0 solutions for discrete and process manufacturing organizations. Our solutions enable digital transformation, improve production efficiency, enhance quality control, and optimize supply chain management in manufacturing environments."
      serviceComponents={[
        {
          title: 'Manufacturing Execution Systems (MES)',
          description: 'Production planning, shop floor control, real-time monitoring, and quality management for manufacturing operations.'
        },
        {
          title: 'Enterprise Resource Planning',
          description: 'Integrated ERP systems designed for manufacturing, including inventory management, production scheduling, and cost accounting.'
        },
        {
          title: 'Supply Chain Management',
          description: 'Supplier management, procurement optimization, demand forecasting, and logistics coordination.'
        },
        {
          title: 'Quality Management Systems',
          description: 'Product quality tracking, process compliance, non-conformance management, and continuous improvement tools.'
        },
        {
          title: 'IoT & Predictive Maintenance',
          description: 'Connected factory solutions, equipment monitoring, predictive analytics, and preventive maintenance systems.'
        }
      ]}
      keyBenefits={[
        'Increased production efficiency and throughput',
        'Reduced manufacturing waste and defects',
        'Improved equipment uptime and maintenance',
        'Better inventory and supply chain management',
        'Enhanced product quality and consistency',
        'Data-driven decision making and optimization'
      ]}
    />
  );
};

export default ManufacturingIndustryPage;
