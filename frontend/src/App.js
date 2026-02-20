import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';

// Sections
import Navigation from './components/Navigation';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import CapabilitiesSection from './components/CapabilitiesSection';
import ComplianceSection from './components/ComplianceSection';
import FabricScaleSection from './components/FabricScaleSection';
import HeroProductsSection from './components/HeroProductsSection';
import GovernmentSection from './components/GovernmentSection';
import BrandPortfolioSection from './components/BrandPortfolioSection';
import ManufacturingSection from './components/ManufacturingSection';
import SustainabilitySection from './components/SustainabilitySection';
import NextChapterSection from './components/NextChapterSection';
import PeopleSection from './components/PeopleSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import AdminPanel from './components/AdminPanel';

const HomePage = () => (
  <>
    <Navigation />
    <main>
      <HeroSection />
      <AboutSection />
      <CapabilitiesSection />
      <ComplianceSection />
      <FabricScaleSection />
      <HeroProductsSection />
      <GovernmentSection />
      <BrandPortfolioSection />
      <ManufacturingSection />
      <SustainabilitySection />
      <NextChapterSection />
      <PeopleSection />
      <ContactSection />
    </main>
    <Footer />
  </>
);

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/admin" element={<AdminPanel />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
