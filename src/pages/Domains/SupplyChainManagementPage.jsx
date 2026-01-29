import React from 'react';
import ServiceDetailTemplate from '../../components/ServiceDetailTemplate';

const SupplyChainManagementPage = () => {
  return (
    <ServiceDetailTemplate
      title="Supply Chain Management"
      breadcrumbPath="By Domain"
      overview="Our Supply Chain Management solutions optimize the entire supply chain from procurement through delivery. We help organizations enhance visibility, reduce costs, improve efficiency, and strengthen supplier relationships across complex, multi-tier supply networks."
      serviceComponents={[
        {
          title: 'Supply Chain Visibility',
          description: 'Real-time tracking and monitoring of inventory, shipments, and supplier performance across the entire supply chain.'
        },
        {
          title: 'Procurement Optimization',
          description: 'Streamlined supplier management, contract management, and procurement process automation.'
        },
        {
          title: 'Logistics & Distribution',
          description: 'Optimize warehouse operations, distribution networks, and last-mile delivery for improved efficiency.'
        },
        {
          title: 'Demand Planning',
          description: 'Advanced forecasting and demand planning to balance inventory levels with customer demand.'
        }
      ]}
      keyBenefits={[
        'Reduced supply chain costs and waste',
        'Improved inventory turnover and cash flow',
        'Enhanced supplier relationships and collaboration',
        'Greater supply chain resilience',
        'Faster order fulfillment and delivery',
        'Improved customer satisfaction'
      ]}
    />
  );
};

export default SupplyChainManagementPage;
