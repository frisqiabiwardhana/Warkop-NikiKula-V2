import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="relative h-[95vh] w-full overflow-hidden flex items-center justify-center">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url('https://picsum.photos/seed/warkop-bamboo/1920/1080')` }}
      ></div>
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-black/40 to-transparent"></div>
      
      {/* Content */}
      <div className="container mx-auto px-4 relative z-10 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block px-4 py-1.5 bg-secondary text-white rounded-full font-bold text-xs tracking-widest uppercase mb-8 shadow-sm">
            Warung Kopi Purwokerto
          </span>
          <h1 className="text-4xl md:text-7xl font-serif font-normal mb-6 leading-tight">
            Karena hidup penuh dengan warna — <span className="text-secondary italic">WARNIK ❤️</span>
          </h1>
          <p className="text-lg md:text-xl font-medium mb-12 max-w-2xl mx-auto opacity-90">
            Warung kopi cozy dengan vibe bambu autentik di jantung Purwokerto.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <a 
              href="#menu" 
              className="px-10 py-4 bg-secondary text-white rounded-[100px] font-bold flex items-center gap-2 hover:translate-y-[-2px] transition-all shadow-[0_4px_0_#d97706] active:shadow-none active:translate-y-[2px]"
            >
              Lihat Menu <ArrowRight size={20} />
            </a>
            <a 
              href="#about" 
              className="px-10 py-4 bg-white text-primary rounded-[100px] font-bold hover:translate-y-[-2px] transition-all shadow-[0_4px_0_#ccc] active:shadow-none active:translate-y-[2px]"
            >
              Pesan Sekarang
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -ml-3 z-10 text-white/50"
      >
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-white/50 rounded-full"></div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
