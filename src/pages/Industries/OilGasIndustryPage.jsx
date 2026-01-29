import React from 'react';
import ServiceDetailTemplate from '../../components/ServiceDetailTemplate';

const OilGasIndustryPage = () => {
  return (
    <ServiceDetailTemplate
      title="Oil & Gas Sector"
      breadcrumbPath="By Industry"
      overview="Enterprise solutions tailored for the oil and gas industry, covering exploration, production, refining, distribution, and retail operations. We help oil and gas companies optimize asset management, enhance safety, ensure regulatory compliance, and maximize operational efficiency."
      serviceComponents={[
        {
          title: 'Asset & Equipment Management',
          description: 'CMMS solutions, predictive maintenance, equipment lifecycle management, and asset tracking for drilling and production facilities.'
        },
        {
          title: 'Supply Chain & Logistics',
          description: 'Procurement management, crude oil trading platforms, distribution network optimization, and inventory management.'
        },
        {
          title: 'Health, Safety & Environment',
          description: 'HSE management systems, incident reporting, compliance tracking, and environmental impact monitoring.'
        },
        {
          title: 'Production Optimization',
          description: 'SCADA systems integration, production monitoring, resource optimization, and yield management.'
        },
        {
          title: 'Financial & Regulatory',
          description: 'Revenue accounting, royalty management, regulatory compliance, and financial reporting solutions.'
        }
      ]}
      keyBenefits={[
        'Improved operational efficiency and asset utilization',
        'Enhanced safety and environmental compliance',
        'Reduced downtime and maintenance costs',
        'Better production planning and forecasting',
        'Streamlined regulatory reporting and audit trails',
        'Increased profitability through optimization'
      ]}
    />
  );
};

export default OilGasIndustryPage;
