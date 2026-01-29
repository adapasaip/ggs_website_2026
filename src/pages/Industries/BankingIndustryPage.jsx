import React from 'react';
import ServiceDetailTemplate from '../../components/ServiceDetailTemplate';

const BankingIndustryPage = () => {
  return (
    <ServiceDetailTemplate
      title="Banking and Financial Services"
      breadcrumbPath="By Industry"
      overview="Comprehensive solutions for banking, insurance, and financial services institutions. Our expertise spans retail banking, corporate banking, capital markets, insurance, and wealth management. We help financial institutions navigate regulatory requirements, enhance customer experiences, and drive digital transformation."
      serviceComponents={[
        {
          title: 'Retail Banking Solutions',
          description: 'Account management, loan origination, deposit management, and customer service platforms for retail banking operations.'
        },
        {
          title: 'Capital Markets & Trading',
          description: 'Trade pricing, capture and processing solutions for equities, derivatives, and fixed income trading operations.'
        },
        {
          title: 'Risk Management & Compliance',
          description: 'Regulatory compliance, anti-money laundering, know-your-customer, and enterprise risk management solutions.'
        },
        {
          title: 'Insurance Solutions',
          description: 'Policy management, claims processing, underwriting automation, and insurance distribution systems.'
        },
        {
          title: 'Wealth Management',
          description: 'Portfolio management, advisory solutions, and high-net-worth client management platforms.'
        }
      ]}
      keyBenefits={[
        'Enhanced regulatory compliance and audit capabilities',
        'Reduced operational risk and fraud',
        'Improved customer onboarding and experience',
        'Faster transaction processing and settlement',
        'Better risk assessment and portfolio management',
        'Competitive advantage through digital banking'
      ]}
    />
  );
};

export default BankingIndustryPage;
