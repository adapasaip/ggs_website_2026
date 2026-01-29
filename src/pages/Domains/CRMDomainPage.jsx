import React from 'react';
import ServiceDetailTemplate from '../../components/ServiceDetailTemplate';

const CRMDomainPage = () => {
  return (
    <ServiceDetailTemplate
      title="Customer Relationship Management"
      breadcrumbPath="By Domain"
      overview="Our Customer Relationship Management solutions offer methodologies and tools to optimize customer relationships by integrating marketing, sales, and service in an organized way. Our CRM solutions enable every customer interaction as an opportunity to improve retention, increase revenue, build loyalty, and strengthen your brand."
      serviceComponents={[
        {
          title: 'Sales Automation',
          description: 'Sales force automation, opportunity management, pipeline tracking, and sales performance analytics for enhanced productivity.'
        },
        {
          title: 'Marketing Automation',
          description: 'Campaign management, lead nurturing, email marketing, and multi-channel marketing orchestration.'
        },
        {
          title: 'Customer Service',
          description: 'Contact center solutions, ticket management, customer service automation, and knowledge management systems.'
        },
        {
          title: 'Customer Analytics',
          description: '360-degree customer view, customer segmentation, predictive analytics, and customer intelligence.'
        }
      ]}
      keyBenefits={[
        'Measurable business outcomes and ROI',
        'Customized solutions aligned to your needs',
        'Implementation support and ongoing optimization',
        'Expert team with deep domain knowledge',
        'Increased sales productivity and automation',
        'Improved customer retention and lifetime value'
      ]}
    />
  );
};

export default CRMDomainPage;
