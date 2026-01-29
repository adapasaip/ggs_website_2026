import React from 'react';
import ServiceDetailTemplate from '../../components/ServiceDetailTemplate';

const HealthLifeIndustryPage = () => {
  return (
    <ServiceDetailTemplate
      title="Health and Life Services"
      breadcrumbPath="By Industry"
      overview="Comprehensive healthcare IT solutions for hospitals, clinics, pharmaceutical companies, and healthcare service providers. Our solutions streamline patient care delivery, ensure HIPAA compliance, improve operational efficiency, and enable digital health innovations."
      serviceComponents={[
        {
          title: 'Electronic Health Records (EHR)',
          description: 'Complete patient medical records management, clinical documentation, and interoperable healthcare information systems.'
        },
        {
          title: 'Hospital Information Systems',
          description: 'Admission management, bed management, OR scheduling, pharmacy integration, and patient billing systems.'
        },
        {
          title: 'Telemedicine & Remote Care',
          description: 'Virtual consultation platforms, remote patient monitoring, and digital health engagement solutions.'
        },
        {
          title: 'Pharmacy & Drug Management',
          description: 'Pharmacy management, drug inventory, prescription management, and pharmaceutical supply chain solutions.'
        },
        {
          title: 'Clinical Decision Support',
          description: 'AI-powered diagnostic assistance, treatment recommendations, and clinical analytics platforms.'
        }
      ]}
      keyBenefits={[
        'Improved patient care quality and outcomes',
        'Enhanced data security and HIPAA compliance',
        'Reduced administrative burden on clinical staff',
        'Better medication safety and inventory management',
        'Increased operational efficiency and cost reduction',
        'Enable telemedicine and remote patient care'
      ]}
    />
  );
};

export default HealthLifeIndustryPage;
