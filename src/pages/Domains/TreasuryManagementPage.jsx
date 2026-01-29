import React from 'react';
import ServiceDetailTemplate from '../../components/ServiceDetailTemplate';

const TreasuryManagementPage = () => {
  return (
    <ServiceDetailTemplate
      title="Treasury Management"
      breadcrumbPath="By Domain"
      overview="Our Treasury Management solutions enable enterprises to optimize cash management, liquidity, and financial operations. We provide tools and strategies to manage currency risk, improve cash flow visibility, and strengthen financial control."
      serviceComponents={[
        {
          title: 'Cash Management',
          description: 'Centralized cash visibility, liquidity forecasting, and optimized fund positioning across the organization.'
        },
        {
          title: 'Liquidity Planning',
          description: 'Advanced forecasting and liquidity optimization to ensure adequate working capital and operational flexibility.'
        },
        {
          title: 'Currency & Risk Management',
          description: 'Manage foreign exchange exposure, interest rate risk, and implement hedging strategies.'
        },
        {
          title: 'Banking Integration',
          description: 'Seamless integration with banking partners for efficient fund transfers and payment processing.'
        }
      ]}
      keyBenefits={[
        'Improved cash flow visibility and control',
        'Optimized liquidity and working capital',
        'Reduced funding costs',
        'Enhanced financial risk management',
        'Faster transaction processing',
        'Stronger financial stability'
      ]}
    />
  );
};

export default TreasuryManagementPage;
