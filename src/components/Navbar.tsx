import { useState, useEffect } from 'react';
import { ShoppingCart, Menu, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { motion, AnimatePresence } from 'motion/react';

const Navbar = ({ onOpenCart }: { onOpenCart: () => void }) => {
  const { totalItems } = useCart();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Beranda', href: '#home' },
    { name: 'Menu', href: '#menu' },
    { name: 'Tentang Kami', href: '#about' },
    { name: 'Lokasi', href: '#location' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'glass-effect pt-3 pb-3' : 'bg-transparent pt-6 pb-6'}`}>
      <div className="container mx-auto px-4 flex justify-between items-center">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-3">
          <div className="relative">
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="w-11 h-11 bg-linear-to-br from-primary to-secondary rounded-lg flex items-center justify-center text-white font-black text-2xl shadow-[2px_2px_0_var(--color-earthy-brown)]"
            >
              W
            </motion.div>
            <motion.div 
              animate={{ y: [0, -4, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="absolute -top-3 -right-1 text-primary text-xl font-serif"
            >
              ~
            </motion.div>
          </div>
          <div className="flex flex-col">
            <span className={`font-serif font-bold text-xl leading-none tracking-tight ${isScrolled ? 'text-primary' : 'text-white'}`}>WARKOP NIKIKULA</span>
          </div>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className={`font-semibold hover:text-secondary transition-colors ${isScrolled ? 'text-earthy-brown' : 'text-white'}`}
            >
              {link.name}
            </a>
          ))}
          <button 
            onClick={onOpenCart}
            className="relative p-2 bg-white/20 hover:bg-white/30 rounded-full transition-all text-white md:text-earthy-brown md:bg-transparent"
          >
            <ShoppingCart className={isScrolled ? 'text-earthy-brown' : 'text-white'} size={24} />
            <AnimatePresence>
              {totalItems > 0 && (
                <motion.span 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="absolute -top-1 -right-1 bg-primary text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full font-bold border-2 border-white"
                >
                  {totalItems}
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>

        {/* Mobile menu button and cart */}
        <div className="md:hidden flex items-center gap-4">
          <button onClick={onOpenCart} className="relative transition-all">
            <ShoppingCart className={isScrolled ? 'text-earthy-brown' : 'text-white'} size={24} />
            <AnimatePresence>
              {totalItems > 0 && (
                <motion.span 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="absolute -top-2 -right-2 bg-primary text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full font-bold border-2 border-white"
                >
                  {totalItems}
                </motion.span>
              )}
            </AnimatePresence>
          </button>
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-white">
            {isMobileMenuOpen ? <X className={isScrolled ? 'text-earthy-brown' : 'text-white'} /> : <Menu className={isScrolled ? 'text-earthy-brown' : 'text-white'} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white overflow-hidden shadow-xl"
          >
            <div className="flex flex-col p-4 gap-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="font-bold text-earthy-brown text-lg border-b border-gray-100 pb-2"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
