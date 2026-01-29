import React from 'react';
import ServiceDetailTemplate from '../../components/ServiceDetailTemplate';

const CapitalMarketPage = () => {
  return (
    <ServiceDetailTemplate
      title="Capital Market Solutions"
      breadcrumbPath="By Domain"
      overview="We provide complete end-to-end trade pricing, capture and processing solutions catering to institutional banking businesses using modern trading platforms and technologies. Our solutions streamline trading operations, reduce operational risk, and improve settlement efficiency."
      serviceComponents={[
        {
          title: 'Trade Lifecycle Management',
          description: 'Pre-trade analysis, trade capture, confirmation matching, and settlement processing for equities, derivatives, and fixed income.'
        },
        {
          title: 'Risk Management & Compliance',
          description: 'Real-time position monitoring, exposure management, regulatory reporting, and compliance automation.'
        },
        {
          title: 'Market Data Management',
          description: 'Real-time market data feeds, reference data management, and data quality assurance.'
        },
        {
          title: 'Analytics & Reporting',
          description: 'P&L analysis, performance analytics, regulatory reporting, and executive dashboards.'
        }
      ]}
      keyBenefits={[
        'Faster trade execution and settlement',
        'Reduced operational risk and errors',
        'Enhanced regulatory compliance',
        'Improved operational efficiency',
        'Better trading insights and analytics',
        'Scalable solutions for growing trading volumes'
      ]}
    />
  );
};

export default CapitalMarketPage;
