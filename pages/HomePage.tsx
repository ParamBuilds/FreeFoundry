
import React from 'react';
import PageWrapper from '../components/ui/PageWrapper';
import Hero from '../components/home/Hero';
import ToolShowcase from '../components/home/ToolShowcase';
import WhyFreeFoundry from '../components/home/WhyFreeFoundry';
import Faq from '../components/home/Faq';

const HomePage: React.FC = () => {
  return (
    <PageWrapper>
      <Hero />
      <ToolShowcase />
      <WhyFreeFoundry />
      <Faq />
    </PageWrapper>
  );
};

export default HomePage;
