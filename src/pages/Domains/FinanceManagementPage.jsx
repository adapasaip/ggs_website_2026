import React from 'react';
import ServiceDetailTemplate from '../../components/ServiceDetailTemplate';

const FinanceManagementPage = () => {
  return (
    <ServiceDetailTemplate
      title="Finance Management"
      breadcrumbPath="By Domain"
      overview="Financial planning, management, and optimization solutions that enable better financial decision-making and control. Our solutions cover accounting, budgeting, forecasting, and financial analysis across the organization."
      serviceComponents={[
        {
          title: 'Financial Accounting',
          description: 'General ledger, accounts payable, accounts receivable, and financial statement preparation.'
        },
        {
          title: 'Budgeting & Planning',
          description: 'Budget creation, scenario planning, variance analysis, and rolling forecasts.'
        },
        {
          title: 'Cost Management',
          description: 'Cost center management, activity-based costing, and profitability analysis.'
        },
        {
          title: 'Treasury Management',
          description: 'Cash management, liquidity planning, bank reconciliation, and payment processing.'
        }
      ]}
      keyBenefits={[
        'Improved financial visibility and control',
        'Faster financial close and reporting',
        'Better budgeting and forecasting accuracy',
        'Reduced financial risk and compliance issues',
        'Enhanced profitability analysis',
        'Stronger financial decision-making'
      ]}
    />
  );
};

export default FinanceManagementPage;
