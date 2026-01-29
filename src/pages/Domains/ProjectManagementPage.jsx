import React from 'react';
import ServiceDetailTemplate from '../../components/ServiceDetailTemplate';

const ProjectManagementPage = () => {
  return (
    <ServiceDetailTemplate
      title="Project Management"
      breadcrumbPath="By Domain"
      overview="Enterprise project management and delivery excellence solutions that help organizations execute projects on time and within budget. Our solutions enable better planning, tracking, and control of project portfolios and individual initiatives."
      serviceComponents={[
        {
          title: 'Project Planning & Control',
          description: 'Work breakdown structure, scheduling, resource planning, and progress tracking.'
        },
        {
          title: 'Portfolio Management',
          description: 'Project portfolio optimization, demand management, and strategic alignment.'
        },
        {
          title: 'Time & Resource Management',
          description: 'Timesheet management, resource capacity planning, and utilization optimization.'
        },
        {
          title: 'Collaboration Tools',
          description: 'Team collaboration, document management, communication tools, and project dashboards.'
        }
      ]}
      keyBenefits={[
        'On-time and on-budget project delivery',
        'Improved project visibility and control',
        'Better resource utilization and planning',
        'Reduced project risk and delays',
        'Enhanced team collaboration and productivity',
        'Data-driven project management decisions'
      ]}
    />
  );
};

export default ProjectManagementPage;
