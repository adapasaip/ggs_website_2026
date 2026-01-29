import React from 'react';
import GenericPage from './GenericPage';

const BlockchainPage = () => {
  const content = `
    <h2 class="text-3xl font-bold mb-6">Blockchain Solutions</h2>
    <p class="mb-4">
      Explore the potential of blockchain technology to create transparent, secure, and decentralized 
      solutions for your business challenges.
    </p>
    
    <h3 class="text-2xl font-bold mb-4 mt-8">Our Blockchain Services:</h3>
    <ul class="list-disc list-inside space-y-3 mb-6">
      <li>Blockchain Strategy & Consulting</li>
      <li>Smart Contract Development</li>
      <li>Enterprise Blockchain Solutions</li>
      <li>Cryptocurrency & Token Solutions</li>
      <li>Blockchain Security Audits</li>
      <li>DApp Development & Integration</li>
    </ul>

    <h3 class="text-2xl font-bold mb-4 mt-8">Transform With Blockchain Technology</h3>
    <p class="mb-4">
      Our blockchain experts help you assess opportunities, design secure solutions, and implement 
      blockchain technology that drives efficiency and trust in your operations.
    </p>
  `;

  return (
    <GenericPage
      title="Blockchain Solutions"
      subtitle="Build secure and transparent solutions with blockchain technology"
      breadcrumb="Services"
      content={content}
      backLink="/services"
    />
  );
};

export default BlockchainPage;






