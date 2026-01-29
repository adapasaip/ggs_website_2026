import React from 'react';
import ServiceDetailTemplate from '../../components/ServiceDetailTemplate';

const DigitalMarketingPage = () => {
  return (
    <ServiceDetailTemplate
      title="Digital Marketing"
      breadcrumbPath="By Domain"
      overview="Integrated marketing automation and digital engagement solutions that help you run campaigns aligned with customer interests and preferences. Our solutions enable marketing at scale while providing customer insight and enabling personalized engagement across all channels."
      serviceComponents={[
        {
          title: 'Marketing Automation',
          description: 'Campaign automation, lead scoring, nurture workflows, and marketing intelligence platforms.'
        },
        {
          title: 'Content Management',
          description: 'Digital asset management, content distribution, and omnichannel content strategies.'
        },
        {
          title: 'Social & Digital',
          description: 'Social media management, digital advertising, web analytics, and customer engagement tools.'
        },
        {
          title: 'Customer Insights',
          description: 'Customer analytics, behavior tracking, segmentation, and personalization engines.'
        }
      ]}
      keyBenefits={[
        'Increased marketing efficiency and ROI',
        'Better customer targeting and personalization',
        'Integrated multi-channel marketing',
        'Improved lead quality and conversion',
        'Data-driven marketing decisions',
        'Measurable campaign performance'
      ]}
    />
  );
};

export default DigitalMarketingPage;
