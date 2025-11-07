import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import PainPointsVsDreamState from './components/PainPointsVsDreamState';
import ServicesPage from './components/ServicesPage';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ContactModal from './components/ContactModal';

function App() {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  const openContactModal = () => setIsContactModalOpen(true);
  const closeContactModal = () => setIsContactModalOpen(false);

  return (
    <div className="min-h-screen bg-white">
      <Header onOpenContactModal={openContactModal} />
      <Hero onOpenContactModal={openContactModal} />
      <PainPointsVsDreamState onOpenContactModal={openContactModal} />
      <ServicesPage onOpenContactModal={openContactModal} />
      <FAQ onOpenContactModal={openContactModal} />
      <Contact />
      <Footer />
      <ContactModal isOpen={isContactModalOpen} onClose={closeContactModal} />
    </div>
  );
}

export default App;