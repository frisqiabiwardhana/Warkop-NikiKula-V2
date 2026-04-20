import { motion } from 'motion/react';
import { Plus } from 'lucide-react';
import { MenuItem } from '../data/menuData';
import { useCart } from '../context/CartContext';

const MenuCard = ({ item }: { item: MenuItem }) => {
  const { dispatch } = useCart();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const getEmoji = (category: string) => {
    switch (category) {
      case 'Niki Kopi': return '☕';
      case 'Niki Bukan Kopi': return '🥤';
      case 'Niki Cemilan': return '🍱';
      case 'Menu Makanan': return '🥣';
      case 'Toping': return '🧀';
      default: return '🍴';
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="bg-warm-cream rounded-2xl p-4 flex gap-4 border border-black/5 items-center shadow-sm"
    >
      {/* Icon Area */}
      <div className="w-20 h-20 bg-gray-200/50 rounded-xl flex-shrink-0 flex items-center justify-center text-3xl">
        {getEmoji(item.category)}
      </div>

      {/* Content */}
      <div className="flex-grow flex flex-col justify-between overflow-hidden">
        <h3 className="font-bold text-sm text-earthy-brown leading-tight truncate">
          {item.name}
        </h3>
        <div className="flex items-center justify-between mt-3">
          <span className="text-base font-bold text-primary">
            {formatPrice(item.price)}
          </span>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => dispatch({ type: 'ADD_TO_CART', payload: item })}
            className="w-8 h-8 bg-bamboo-green text-white rounded-lg flex items-center justify-center shadow-sm"
          >
            <Plus size={18} />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default MenuCard;
