import React from 'react';
import ServiceDetailTemplate from '../../components/ServiceDetailTemplate';

const AutomotiveIndustryPage = () => {
  return (
    <ServiceDetailTemplate
      title="Automotive"
      breadcrumbPath="By Industry"
      overview="We provide specialized solutions for the automotive industry, addressing manufacturing, supply chain, aftermarket services, and dealer management challenges. Our expertise helps automotive companies optimize operations, improve efficiency, and enhance customer experiences."
      serviceComponents={[
        {
          title: 'Manufacturing & Production Management',
          description: 'Enterprise resource planning solutions optimized for automotive production lines, inventory management, and quality control systems.'
        },
        {
          title: 'Supply Chain & Logistics',
          description: 'End-to-end supply chain visibility and optimization, from supplier management to just-in-time delivery and parts tracking.'
        },
        {
          title: 'Dealer Management Systems',
          description: 'Comprehensive dealer portal and management systems for inventory, sales, service scheduling, and customer relationship management.'
        },
        {
          title: 'Aftermarket Services',
          description: 'Solutions for parts distribution, service center operations, and customer warranty management.'
        }
      ]}
      keyBenefits={[
        'Improved production efficiency and quality control',
        'Reduced supply chain costs and lead times',
        'Enhanced dealer and customer experience',
        'Better inventory management and forecasting',
        'Streamlined operations across manufacturing facilities',
        'Increased profitability and market competitiveness'
      ]}
    />
  );
};

export default AutomotiveIndustryPage;
