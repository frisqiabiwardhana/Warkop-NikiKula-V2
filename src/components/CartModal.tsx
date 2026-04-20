import { X, Plus, Minus, Trash2, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useCart } from '../context/CartContext';
import { useState } from 'react';

const CartModal = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  const { state, dispatch, totalPrice } = useCart();
  const [buyerName, setBuyerName] = useState('');
  const [notes, setNotes] = useState('');

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const handleSendWA = () => {
    if (state.items.length === 0) return;
    if (!buyerName.trim()) {
      alert('Tuliskan nama Anda terlebih dahulu.');
      return;
    }

    const waNumber = '62895386934881';
    let message = `*HALO WARKOP NIKIKULA!* ☕\n`;
    message += `Saya mau pesan menu enak nih:\n\n`;
    message += `----------------------------\n`;
    message += `*Nama Pembeli:* ${buyerName}\n`;
    
    state.items.forEach((item, index) => {
      message += `${index + 1}. ${item.name} x${item.quantity} (@${formatPrice(item.price)})\n`;
    });
    
    message += `----------------------------\n`;
    message += `*TOTAL:* ${formatPrice(totalPrice)}\n`;
    if (notes.trim()) {
      message += `*Catatan:* ${notes}\n`;
    }
    message += `\n_Mohon segera diproses ya, terima kasih!_ ❤️`;

    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${waNumber}?text=${encodedMessage}`, '_blank');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex justify-end">
          {/* Overlay */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          ></motion.div>

          {/* Panel */}
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="relative w-full max-w-md bg-warm-cream h-full shadow-2xl flex flex-col rounded-l-3xl overflow-hidden"
          >
            {/* Header */}
            <div className="p-6 bg-white flex justify-between items-center border-b border-gray-100">
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-serif font-bold text-earthy-brown">Keranjang</h2>
                <span className="bg-secondary text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                  {state.items.length} ITEM
                </span>
              </div>
              <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500">
                <X size={20} />
              </button>
            </div>

            {/* List */}
            <div className="flex-grow overflow-y-auto p-6 space-y-4">
              {state.items.length === 0 ? (
                <div className="h-40 flex flex-col items-center justify-center text-gray-400 gap-4">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center">
                    <Trash2 size={32} />
                  </div>
                  <p className="font-bold">Wah, keranjang masih kosong nih!</p>
                </div>
              ) : (
                state.items.map((item) => (
                  <motion.div 
                    layout
                    key={item.id}
                    className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex gap-4"
                  >
                    <img src={item.image} alt={item.name} className="w-20 h-20 rounded-xl object-cover" />
                    <div className="flex-grow">
                      <div className="flex justify-between items-start">
                        <h4 className="font-bold text-earthy-brown pr-4">{item.name}</h4>
                        <button 
                          onClick={() => dispatch({ type: 'REMOVE_FROM_CART', payload: item.id })}
                          className="text-gray-300 hover:text-primary transition-colors"
                        >
                          <X size={18} />
                        </button>
                      </div>
                      <p className="text-primary font-black text-sm mb-3">{formatPrice(item.price)}</p>
                      
                      <div className="flex items-center gap-3">
                        <button 
                          onClick={() => dispatch({ type: 'UPDATE_QUANTITY', payload: { id: item.id, quantity: item.quantity - 1 } })}
                          className="w-8 h-8 rounded-lg border border-gray-100 flex items-center justify-center hover:bg-warm-cream transition-colors"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="font-bold text-sm w-4 text-center">{item.quantity}</span>
                        <button 
                          onClick={() => dispatch({ type: 'UPDATE_QUANTITY', payload: { id: item.id, quantity: item.quantity + 1 } })}
                          className="w-8 h-8 rounded-lg border border-gray-100 flex items-center justify-center hover:bg-warm-cream transition-colors text-secondary"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {/* Footer Form */}
            {state.items.length > 0 && (
              <div className="p-6 bg-white border-t border-gray-100 space-y-4">
                <div className="space-y-3">
                  <div>
                    <label className="text-xs font-bold uppercase text-gray-400 mb-1 block">Nama Pembeli</label>
                    <input 
                      type="text" 
                      placeholder="Contoh: Budi Santoso"
                      value={buyerName}
                      onChange={(e) => setBuyerName(e.target.value)}
                      className="w-full px-4 py-2 bg-warm-cream border border-gray-100 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all placeholder:text-gray-300 font-medium"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold uppercase text-gray-400 mb-1 block">Catatan (Optional)</label>
                    <textarea 
                      placeholder="Contoh: Kopi susunya kurangi gula ya"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full px-4 py-2 bg-warm-cream border border-gray-100 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all placeholder:text-gray-300 font-medium h-20 resize-none"
                    ></textarea>
                  </div>
                </div>

                <div className="pt-2">
                  <div className="flex justify-between items-center mb-4">
                    <span className="font-bold text-gray-400 text-sm">Estimasi Total ({state.items.length} item)</span>
                    <span className="text-2xl font-black text-primary">{formatPrice(totalPrice)}</span>
                  </div>
                  <button 
                    onClick={handleSendWA}
                    className="w-full py-4 bg-bamboo-green text-white rounded-[100px] font-bold flex items-center justify-center gap-3 shadow-[0_4px_0_#3a5c34] transition-all hover:translate-y-[-2px] active:translate-y-[2px] active:shadow-none"
                  >
                    Checkout Pesanan <Send size={20} />
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default CartModal;
