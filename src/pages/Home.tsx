import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import AboutSection from '../components/AboutSection';
import MenuSection from '../components/MenuSection';
import Footer from '../components/Footer';
import CartModal from '../components/CartModal';
import FloatingWhatsApp from '../components/FloatingWhatsApp';
import { motion, AnimatePresence } from 'motion/react';

const Home = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [showToast, setShowToast] = useState(false);

  // Simple toast logic when cart length changes could be here, 
  // but for now we'll just focus on structure.

  return (
    <div className="relative">
      <Navbar onOpenCart={() => setIsCartOpen(true)} />
      
      <main>
        <Hero />
        <AboutSection />
        <MenuSection />
      </main>

      <Footer />

      <CartModal isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      
      <FloatingWhatsApp />
    </div>
  );
};

export default Home;
