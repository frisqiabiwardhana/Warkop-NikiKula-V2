import { Instagram, MapPin, Phone, MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';

const Footer = () => {
  return (
    <footer className="bg-earthy-brown text-white py-6 text-[11px] font-sans tracking-wider">
      <div className="container mx-auto px-10 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="opacity-80">
          Gang Volly, Mangunjaya, Kec. Purwokerto Timur • Buka Setiap Hari (11:00 - 01:00)
        </div>
        <div className="flex flex-wrap justify-center gap-6 font-bold uppercase">
          <a href="https://maps.app.goo.gl/iRRXFdFZanbME8Qg8" target="_blank" className="hover:text-secondary transition-colors">
            📍 Google Maps
          </a>
          <a href="https://instagram.com/warkopnikikula" target="_blank" className="hover:text-secondary transition-colors">
            📷 Instagram
          </a>
          <span className="opacity-40">© 2024 Warkop NikiKula</span>
        </div>
      </div>
    </footer>
  );
};

const ArrowRight = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14m-7-7 7 7-7 7"/></svg>
);

export default Footer;
