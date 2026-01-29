import React from 'react';
import ServiceDetailTemplate from '../../components/ServiceDetailTemplate';

const RiskManagementPage = () => {
  return (
    <ServiceDetailTemplate
      title="Risk Management"
      breadcrumbPath="By Domain"
      overview="Our Risk Management solutions enable enterprises to identify, assess, and mitigate business risks proactively. We provide comprehensive frameworks, tools, and processes to manage operational, financial, compliance, and strategic risks across your organization."
      serviceComponents={[
        {
          title: 'Enterprise Risk Assessment',
          description: 'Comprehensive risk identification, analysis, and prioritization across all business functions and operational areas.'
        },
        {
          title: 'Risk Mitigation Strategies',
          description: 'Develop and implement strategies to reduce risk exposure while maintaining operational efficiency.'
        },
        {
          title: 'Compliance & Regulatory Risk',
          description: 'Ensure adherence to industry regulations and compliance requirements with automated monitoring and reporting.'
        },
        {
          title: 'Business Continuity Planning',
          description: 'Create disaster recovery and business continuity plans to ensure organizational resilience.'
        }
      ]}
      keyBenefits={[
        'Reduced organizational risk and exposure',
        'Improved compliance and regulatory readiness',
        'Enhanced business continuity and resilience',
        'Better decision-making with risk insights',
        'Proactive risk management and mitigation',
        'Increased stakeholder confidence'
      ]}
    />
  );
};

export default RiskManagementPage;
