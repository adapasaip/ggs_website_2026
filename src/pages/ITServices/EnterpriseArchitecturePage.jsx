import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

const EnterpriseArchitecturePage = () => (
  <div>
    {/* Breadcrumb */}
    <div className="bg-white border-b border-gray-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex items-center gap-2 text-sm">
          <Link to="/" className="flex items-center gap-1 text-black hover:text-cyan-600 transition-colors">
            <Home size={16} />
            <span>Home</span>
          </Link>
          <ChevronRight size={16} className="text-gray-400" />
          <Link to="/it-services" className="text-black hover:text-cyan-600 transition-colors">
            IT Services
          </Link>
          <ChevronRight size={16} className="text-gray-400" />
          <span className="text-gray-700 font-medium">Enterprise Architecture</span>
        </div>
      </div>
    </div>
    <div className="max-w-4xl mx-auto py-16 px-4">
    <h1 className="text-4xl font-bold mb-6 text-cyan-700">Enterprise Architecture Solutions</h1>
    <div className="space-y-6 text-black/80 text-lg whitespace-pre-line">
      {`Strategic enterprise architecture design and planning services that align IT with business objectives. Our solutions help organizations build scalable, flexible, and resilient IT systems.

Key Capabilities:
- Architecture Strategy: Define long-term IT vision aligned with business goals
- System Design: Design enterprise systems for scalability and performance
- Technology Assessment: Evaluate current technology landscape and identify improvements
- Integration Architecture: Design seamless integration across systems and applications
- Security Architecture: Implement secure and compliant system designs
- Cloud Architecture: Design hybrid and multi-cloud solutions

Our Architecture Services Include:
- Enterprise architecture framework development
- Digital transformation roadmaps
- Application portfolio optimization
- Infrastructure modernization strategies
- API and microservices architecture
- Business continuity and disaster recovery planning

Benefits:
- Better alignment of IT with business strategy
- Improved system scalability and flexibility
- Reduced complexity in IT environment
- Faster time-to-market for new solutions
- Lower total cost of ownership
- Enhanced security and compliance posture`}
    </div>
    </div>
  </div>
);

export default EnterpriseArchitecturePage;

