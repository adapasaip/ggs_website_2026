import React from 'react';
import SEOHelmet from '../components/SEOHelmet';
import HomePageModern from './HomePageModern';
import { seoConfig } from '../config/seoConfig';

const HomePage = () => {
  const pageSEO = seoConfig.pages.home;
  
  return (
    <>
      <SEOHelmet
        title={pageSEO.title}
        description={pageSEO.description}
        keywords={pageSEO.keywords}
        canonical={pageSEO.canonical}
        ogImage={pageSEO.image}
        ogType={pageSEO.type}
        includeOrganization={true}
      />
      <HomePageModern />
    </>
  );
};

export default HomePage;

