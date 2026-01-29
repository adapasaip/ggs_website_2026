import React from 'react';
import GenericPage from './GenericPage';

const SecurityPage = () => {
  const content = `
    <h2 class="text-3xl font-bold mb-6">Cybersecurity Services</h2>
    <p class="mb-4">
      Protect your organization from evolving cyber threats with our comprehensive security solutions. 
      We provide defense-in-depth strategies tailored to your industry and risk profile.
    </p>
    
    <h3 class="text-2xl font-bold mb-4 mt-8">Our Security Services:</h3>
    <ul class="list-disc list-inside space-y-3 mb-6">
      <li>Security Assessment & Penetration Testing</li>
      <li>Managed Security Services (MSS)</li>
      <li>Incident Response & Threat Management</li>
      <li>Security Architecture Design</li>
      <li>Compliance & Regulatory Advisory</li>
      <li>Employee Security Awareness Training</li>
    </ul>

    <h3 class="text-2xl font-bold mb-4 mt-8">Comprehensive Threat Protection</h3>
    <p class="mb-4">
      Our security experts employ advanced threat detection and response capabilities to safeguard 
      your critical assets, data, and infrastructure against sophisticated cyber attacks.
    </p>
  `;

  return (
    <GenericPage
      title="Cybersecurity"
      subtitle="Defend against threats with enterprise-grade security solutions"
      breadcrumb="Services"
      content={content}
      backLink="/services"
    />
  );
};

export default SecurityPage;






