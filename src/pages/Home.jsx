import React from 'react';
import PageTransition from '../components/shared/PageTransition';
import HeroSlider from '../components/home/HeroSlider';
import WelcomeSection from '../components/home/WelcomeSection';
import FounderSection from '../components/home/FounderSection';
import Products from '../components/home/Products';
import Expertise from '../components/home/Expertise';
import Clients from '../components/home/Clients';
import Testimonials from '../components/home/Testimonials';
import AwardsSection from '../components/home/AwardsSection';

const Home = () => {
  return (
    <PageTransition>
      <div className="font-sans text-slate-800 bg-[#f5f7fa] overflow-x-hidden">
        
        {/* Hero Banner */}
        <HeroSlider />

        {/* About Brief */}
        <WelcomeSection />

        {/* Founder & Director Section */}
        <FounderSection />

        {/* Products (Silent Gensets / Agro Engines) */}
        <Products />

        {/* Services (Cards) */}
        <Expertise />

        {/* Annual Service Leadership & Performance Awards */}
        <AwardsSection />

        {/* Our Customers Logo Strip */}
        <Clients />

        {/* Testimonials */}
        <Testimonials />

      </div>
    </PageTransition>
  );
};

export default Home;
