import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

const JavaPage = () => (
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
          <span className="text-gray-700 font-medium">Java Development</span>
        </div>
      </div>
    </div>
    <div className="max-w-4xl mx-auto py-16 px-4">
    <h1 className="text-4xl font-bold mb-6 text-cyan-700">Java Technologies</h1>
    <div className="space-y-6 text-black/80 text-lg whitespace-pre-line">
      {`Enterprise Java application development and modernization services. We build robust, scalable, and secure Java-based solutions for mission-critical business applications.

Key Capabilities:
- Enterprise Java Development: Full-stack Java application development
- Spring Framework Solutions: Spring Boot, Spring Cloud, and microservices
- Java Web Services: RESTful and SOAP web service development
- Mobile Application Development: Java-based mobile applications
- Cloud-Native Java: Containerized and cloud-deployed Java applications
- Legacy Modernization: Modernizing legacy Java applications

Our Java Services Include:
- Custom Java application development
- Java framework implementation and optimization
- Java performance tuning
- Security and compliance implementation
- Cloud migration of Java applications
- Maintenance and support services

Benefits:
- Platform-independent applications
- Scalable and reliable systems
- Strong security capabilities
- Large ecosystem of libraries and frameworks
- Strong community support
- Cost-effective long-term solutions`}
    </div>
    </div>
  </div>
);

export default JavaPage;

