import React, { useState, useMemo } from 'react';
import { X, Minus, Plus, ShoppingBag, Loader2, ShieldCheck } from 'lucide-react';
import { CartItem } from '../types';
import SlantButton from './Button';

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQty: (id: string, delta: number) => void;
  onClearCart: () => void;
}

const CartSidebar: React.FC<CartSidebarProps> = ({ 
  isOpen, 
  onClose, 
  cart, 
  onUpdateQty,
  onClearCart
}) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [success, setSuccess] = useState(false);

  const cartTotal = useMemo(() => cart.reduce((sum, item) => sum + (item.price * item.qty), 0), [cart]);

  const handleCheckout = () => {
    if (cart.length === 0) return;
    
    setIsProcessing(true);
    
    // Simulate API call and secure handshake
    setTimeout(() => {
      setIsProcessing(false);
      setSuccess(true);
      setTimeout(() => {
        onClearCart();
        setSuccess(false);
        onClose();
        alert("DEPLOYMENT INITIATED.\n\nOur engineers have received your encrypted manifest. Stand by for secure uplink coordinates.");
      }, 1000);
    }, 2000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex justify-end">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-md transition-opacity" onClick={onClose}></div>
      
      {/* Sidebar */}
      <div className="relative w-full max-w-md bg-white border-l-8 border-black h-full shadow-2xl animate-in slide-in-from-right duration-300 flex flex-col">
         
         {/* Header */}
         <div className="p-8 border-b-8 border-black flex justify-between items-center bg-red-600 text-white select-none">
            <h2 className="text-3xl font-black italic uppercase tracking-tighter">Your Loadout</h2>
            <button onClick={onClose} className="border-4 border-black bg-white text-black p-1 hover:bg-black hover:text-white transition-colors"><X size={24} /></button>
         </div>
         
         {/* Cart Items */}
         <div className="flex-grow p-8 overflow-y-auto space-y-6 bg-slate-50">
            {cart.length === 0 ? (
              <div className="text-center mt-20 opacity-50">
                <ShoppingBag size={80} className="mx-auto mb-6 text-black" strokeWidth={1} />
                <p className="font-black uppercase italic text-xl">Inventory Empty.</p>
                <p className="text-xs font-bold mt-2 max-w-[200px] mx-auto">Add hardware or services to initialize deployment sequence.</p>
              </div>
            ) : (
              cart.map(item => (
                <div key={item.id} className="flex gap-4 p-4 border-4 border-black shadow-[6px_6px_0px_black] bg-white transform -rotate-1 hover:rotate-0 transition-transform">
                   <div className="w-14 h-14 flex items-center justify-center bg-yellow-400 border-2 border-black shrink-0">
                      {item.icon}
                   </div>
                   <div className="flex-grow min-w-0">
                      <div className="flex justify-between items-start mb-1">
                        <h4 className="font-black italic uppercase text-sm leading-tight truncate pr-2">{item.name}</h4>
                        <button onClick={() => onUpdateQty(item.id, -item.qty)} className="text-red-600 hover:bg-red-50 p-1 shrink-0"><X size={14} /></button>
                      </div>
                      <div className="flex justify-between items-center mt-4">
                        <div className="flex items-center border-2 border-black text-xs font-black select-none">
                          <button onClick={() => onUpdateQty(item.id, -1)} className="px-2 py-1 border-r-2 border-black hover:bg-slate-100 active:bg-slate-200"><Minus size={10} /></button>
                          <span className="w-8 text-center">{item.qty}</span>
                          <button onClick={() => onUpdateQty(item.id, 1)} className="px-2 py-1 border-l-2 border-black hover:bg-slate-100 active:bg-slate-200"><Plus size={10} /></button>
                        </div>
                        <span className="font-black italic text-black">${(item.price * item.qty).toLocaleString()}</span>
                      </div>
                   </div>
                </div>
              ))
            )}
         </div>

         {/* Footer / Checkout */}
         <div className="p-8 border-t-8 border-black bg-white shadow-[0_-10px_30px_rgba(0,0,0,0.1)] relative overflow-hidden">
            {cart.length > 0 ? (
              <>
                <div className="flex justify-between items-end mb-8">
                   <span className="font-black uppercase italic text-sm">Deployment Total</span>
                   <span className="text-4xl font-black italic tracking-tighter text-red-600 underline underline-offset-4 decoration-black decoration-4">${cartTotal.toLocaleString()}</span>
                </div>
                <SlantButton 
                  className={`w-full py-5 text-2xl ${success ? 'bg-green-600 text-white hover:bg-green-500' : ''}`}
                  onClick={handleCheckout}
                  disabled={isProcessing || success}
                >
                  {success ? (
                    <>
                      <ShieldCheck className="mr-2" /> APPROVED
                    </>
                  ) : isProcessing ? (
                    <>
                      <Loader2 className="animate-spin mr-2" /> ENCRYPTING...
                    </>
                  ) : (
                    'INITIATE DEPLOYMENT'
                  )}
                </SlantButton>
              </>
            ) : (
               <SlantButton className="w-full opacity-50 cursor-not-allowed" disabled>Awaiting Assets</SlantButton>
            )}
         </div>
      </div>
    </div>
  );
};

export default CartSidebar;