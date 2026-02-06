import React from 'react';
import HeroSection from '../components/HeroSection';
import WhoSwishIsForSection from '../components/WhoSwishIsForSection';
import HowItWorksSection from '../components/HowItWorksSection';
import FeaturedExperiencesSection from '../components/FeaturedExperiencesSection';
import TestimonialsSection from '../components/TestimonialsSection';
import CallToActionSection from '../components/CallToActionSection';

const Home: React.FC = () => {
  return (
    <>
      <HeroSection />
      <WhoSwishIsForSection />
      <HowItWorksSection />
      <FeaturedExperiencesSection />
      <TestimonialsSection />
      <CallToActionSection />
    </>
  );
};

export default Home;
