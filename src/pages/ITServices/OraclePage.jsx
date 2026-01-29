import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

const OraclePage = () => (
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
          <span className="text-gray-700 font-medium">Oracle Solutions</span>
        </div>
      </div>
    </div>
    <div className="max-w-4xl mx-auto py-16 px-4">
    <h1 className="text-4xl font-bold mb-6 text-cyan-700">Oracle Database</h1>
    <div className="space-y-6 text-black/80 text-lg whitespace-pre-line">
      {`Enterprise-grade Oracle database solutions for mission-critical applications. We provide comprehensive database design, implementation, and management services.

Key Capabilities:
- Database Design and Architecture: Optimal database design for performance
- Oracle Installation and Configuration: Enterprise-grade setup and configuration
- Performance Tuning: SQL optimization and system performance enhancement
- High Availability Solutions: RAC, Data Guard, and disaster recovery
- Database Security: Comprehensive security and encryption solutions
- Cloud Database Solutions: Oracle Cloud and hybrid database architectures

Our Oracle Services Include:
- Oracle database implementation
- Migration to latest Oracle versions
- Performance diagnostics and tuning
- Backup and recovery solutions
- Database security hardening
- Ongoing monitoring and support

Benefits:
- Highly reliable and secure database platform
- Exceptional performance and scalability
- Comprehensive data protection
- Advanced analytics capabilities
- Enterprise-grade support
- Future-proof technology investments`}
    </div>
    </div>
  </div>
);

export default OraclePage;

