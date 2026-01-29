// GGS Animated Icons - Using public folder paths without spaces
export const iconMap = {
  'analytics.gif': '/images/ggsicons/analytics.gif',
  'artificial-intelligence.gif': '/images/ggsicons/artificial-intelligence.gif',
  'blockchain.gif': '/images/ggsicons/blockchain.gif',
  'building.gif': '/images/ggsicons/building.gif',
  'career.gif': '/images/ggsicons/career.gif',
  'cloud.gif': '/images/ggsicons/cloud.gif',
  'computer-headset-settings.gif': '/images/ggsicons/computer-headset-settings.gif',
  'conveyor-belt.gif': '/images/ggsicons/conveyor-belt.gif',
  'customer.gif': '/images/ggsicons/customer.gif',
  'email.gif': '/images/ggsicons/email.gif',
  'experience.gif': '/images/ggsicons/experience.gif',
  'growth.gif': '/images/ggsicons/growth.gif',
  'market.gif': '/images/ggsicons/market.gif',
  'mortarboard.gif': '/images/ggsicons/mortarboard.gif',
  'online-banking.gif': '/images/ggsicons/online-banking.gif',
  'online-shopping.gif': '/images/ggsicons/online-shopping.gif',
  'performance.gif': '/images/ggsicons/performance.gif',
  'public-relations.gif': '/images/ggsicons/public-relations.gif',
  'report.gif': '/images/ggsicons/report.gif',
  'service-tools.gif': '/images/ggsicons/service-tools.gif',
  'strategic-consulting.gif': '/images/ggsicons/strategic-consulting.gif',
  'team.gif': '/images/ggsicons/team.gif',
  'telephone.gif': '/images/ggsicons/telephone.gif',
  'thunder.gif': '/images/ggsicons/thunder.gif',
  '24-hour-service.gif': '/images/ggsicons/24-hour-service.gif',
};

export const getIcon = (iconName) => {
  return iconMap[iconName] || '';
};
