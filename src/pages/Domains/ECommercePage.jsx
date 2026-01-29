import React from 'react';
import ServiceDetailTemplate from '../../components/ServiceDetailTemplate';

const ECommercePage = () => {
  return (
    <ServiceDetailTemplate
      title="E-Commerce Solutions"
      breadcrumbPath="By Domain"
      overview="End-to-end e-commerce platforms and omnichannel experiences that enable seamless shopping across web, mobile, and physical channels. Our solutions support business models from B2C to B2B, with flexible, scalable architectures that grow with your business."
      serviceComponents={[
        {
          title: 'E-Commerce Platforms',
          description: 'Feature-rich online stores, product catalogs, shopping carts, and checkout experiences with payment integration.'
        },
        {
          title: 'Omnichannel Retail',
          description: 'Unified inventory management, order fulfillment across channels, and seamless customer experiences.'
        },
        {
          title: 'Marketplace Solutions',
          description: 'Multi-vendor marketplace platforms, seller management, and commission handling.'
        },
        {
          title: 'Customer Experience',
          description: 'Personalization engines, recommendation systems, customer reviews, and loyalty programs.'
        }
      ]}
      keyBenefits={[
        'Increased online sales and conversion rates',
        'Seamless omnichannel shopping experiences',
        'Efficient inventory and order management',
        'Improved customer satisfaction and loyalty',
        'Scalable infrastructure for growth',
        'Real-time visibility and analytics'
      ]}
    />
  );
};

export default ECommercePage;
