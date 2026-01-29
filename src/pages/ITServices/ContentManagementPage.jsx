import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

const ContentManagementPage = () => (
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
          <span className="text-gray-700 font-medium">Content Management System</span>
        </div>
      </div>
    </div>
    <div className="max-w-4xl mx-auto py-16 px-4">
    <h1 className="text-4xl font-bold mb-6 text-cyan-700">Content Management Solutions</h1>
    <div className="space-y-6 text-black/80 text-lg whitespace-pre-line">
      {`Enterprise content management systems that help organizations manage, store, and distribute digital content efficiently. Our CMS solutions enable teams to collaborate, streamline workflows, and maintain content governance.

Key Capabilities:
- Document Management: Centralized repository for all business documents with version control
- Digital Asset Management: Organize and manage multimedia assets across the enterprise
- Web Content Management: Easy publishing and management of web content without technical skills
- Workflow Automation: Automate content approval and publication processes
- Collaboration Tools: Enable teams to work together on content creation and management
- Search and Retrieval: Powerful search capabilities to find content quickly

Our CMS Solutions Include:
- Enterprise portals for employee and customer engagement
- Intranet solutions for internal communication
- Web content management platforms
- Digital asset management systems
- Records management solutions
- Multi-channel publishing platforms

Benefits:
- Improved content organization and accessibility
- Faster content publishing and updates
- Better regulatory compliance and auditing
- Enhanced team collaboration
- Reduced content creation costs
- Consistent brand messaging across channels`}
    </div>
    </div>
  </div>
);

export default ContentManagementPage;

