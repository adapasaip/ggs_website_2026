import React from 'react';
import ServiceDetailTemplate from '../../components/ServiceDetailTemplate';

const ITConsultingPage = () => {
  return (
    <ServiceDetailTemplate
      title="IT Consulting Services"
      breadcrumbPath="By Domain"
      overview="Comprehensive IT strategy, architecture, and transformation consulting that helps organizations leverage technology for competitive advantage. From cloud migration to digital transformation, we guide organizations through complex IT initiatives."
      serviceComponents={[
        {
          title: 'IT Strategy & Planning',
          description: 'Technology roadmap development, IT governance, enterprise architecture, and strategic planning.'
        },
        {
          title: 'Cloud Transformation',
          description: 'Cloud migration strategy, cloud architecture design, multi-cloud management, and cloud optimization.'
        },
        {
          title: 'Application Development',
          description: 'Custom application development, API platforms, microservices architecture, and DevOps practices.'
        },
        {
          title: 'Infrastructure & Operations',
          description: 'Infrastructure optimization, cybersecurity architecture, disaster recovery, and IT operations improvement.'
        }
      ]}
      keyBenefits={[
        'Aligned technology strategy with business goals',
        'Reduced IT costs through optimization',
        'Improved system reliability and performance',
        'Enhanced security and compliance',
        'Faster time to market for applications',
        'Scalable and flexible IT infrastructure'
      ]}
    />
  );
};

export default ITConsultingPage;
