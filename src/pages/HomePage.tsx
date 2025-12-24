import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import SearchSection from '../components/SearchSection';
import FeaturedVehicles from '../components/FeaturedVehicles';
import DepotSection from '../components/DepotSection';
import Footer from '../components/Footer';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-black">
      <Header />
      <Hero />
      <SearchSection />
      <FeaturedVehicles />
      <DepotSection />
      <Footer />
    </div>
  );
};

export default HomePage;
