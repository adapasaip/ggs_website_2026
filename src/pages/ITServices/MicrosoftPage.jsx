import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

const MicrosoftPage = () => (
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
          <span className="text-gray-700 font-medium">Microsoft .NET Solutions</span>
        </div>
      </div>
    </div>
    <div className="max-w-4xl mx-auto py-16 px-4">
    <h1 className="text-4xl font-bold mb-6 text-cyan-700">Microsoft Technologies</h1>
    <div className="space-y-6 text-black/80 text-lg whitespace-pre-line">
      {`Comprehensive Microsoft technology solutions including .NET development, Azure cloud services, and enterprise applications. We help organizations leverage Microsoft's integrated ecosystem for business growth.

Key Capabilities:
- .NET Application Development: Custom .NET and .NET Core development
- Azure Cloud Services: Cloud architecture, migration, and optimization
- Office 365 and Teams: Implementation and integration services
- Dynamics 365: CRM and ERP solutions
- SharePoint Solutions: Enterprise collaboration platforms
- Power Platform: Low-code and no-code solutions

Our Microsoft Services Include:
- .NET framework and ASP.NET development
- Azure infrastructure and services
- Hybrid cloud solutions
- Microsoft 365 implementation
- Custom Dynamics solutions
- Integration services

Benefits:
- Seamless integration across Microsoft ecosystem
- Enterprise-grade security
- Scalable cloud infrastructure
- Rapid application development
- Strong support and updates
- Cost-effective licensing options`}
    </div>
    </div>
  </div>
);

export default MicrosoftPage;

