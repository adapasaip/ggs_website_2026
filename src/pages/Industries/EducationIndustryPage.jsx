import React from 'react';
import ServiceDetailTemplate from '../../components/ServiceDetailTemplate';

const EducationIndustryPage = () => {
  return (
    <ServiceDetailTemplate
      title="Education"
      breadcrumbPath="By Industry"
      overview="Digital transformation solutions for educational institutions including schools, colleges, universities, and online learning platforms. Our solutions address student management, faculty engagement, online learning, campus operations, and alumni relationships."
      serviceComponents={[
        {
          title: 'Student Information Systems',
          description: 'Comprehensive platforms for admissions, enrollment, academic records, and student lifecycle management.'
        },
        {
          title: 'Learning Management Systems',
          description: 'Online education platforms, content delivery, virtual classrooms, and assessment tools for blended and distance learning.'
        },
        {
          title: 'Campus Operations Management',
          description: 'Facilities management, maintenance scheduling, resource allocation, and campus infrastructure optimization.'
        },
        {
          title: 'Financial & HR Management',
          description: 'Student billing, scholarship management, faculty HR systems, and payroll integration.'
        },
        {
          title: 'Alumni & Development',
          description: 'Alumni engagement platforms, fundraising management, and donor relationship management solutions.'
        }
      ]}
      keyBenefits={[
        'Improved student outcomes and engagement',
        'Streamlined administrative operations',
        'Enhanced online and blended learning capabilities',
        'Better resource utilization and cost management',
        'Stronger alumni relationships and fundraising',
        'Data-driven decision making for educational planning'
      ]}
    />
  );
};

export default EducationIndustryPage;
