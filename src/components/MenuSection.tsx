import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { menuData, MenuItem } from '../data/menuData';
import MenuCard from './MenuCard';

const categories = ['Semua', 'Niki Kopi', 'Niki Bukan Kopi', 'Niki Cemilan', 'Menu Makanan', 'Toping'];

const MenuSection = () => {
  const [activeCategory, setActiveCategory] = useState('Semua');

  const filteredMenu = useMemo(() => {
    if (activeCategory === 'Semua') return menuData;
    return menuData.filter(item => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="menu" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-earthy-brown">
            Menu <span className="text-primary italic underline underline-offset-8">Warnik</span>
          </h2>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2 rounded-full text-[13px] font-bold transition-all whitespace-nowrap shadow-sm border border-gray-100 ${
                activeCategory === category
                  ? 'bg-primary text-white border-primary'
                  : 'bg-warm-cream text-earthy-brown hover:bg-gray-50'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
        >
          <AnimatePresence mode='popLayout'>
            {filteredMenu.map((item) => (
              <MenuCard key={item.id} item={item} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default MenuSection;
