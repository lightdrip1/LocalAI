import React from 'react';
import { X, CheckCircle2 } from 'lucide-react';
import SlantButton from './Button';
import { ProductItem } from '../types';

interface InfoModalProps {
  item: ProductItem | null;
  onClose: () => void;
  onAddToCart: (item: ProductItem) => void;
}

const InfoModal: React.FC<InfoModalProps> = ({ item, onClose, onAddToCart }) => {
  if (!item) return null;

  const handleAction = () => {
    onAddToCart(item);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose}></div>
      <div className="relative w-full max-w-2xl bg-white border-4 border-black shadow-[16px_16px_0px_0px_rgba(0,0,0,1)] p-8 md:p-12 animate-in zoom-in-95 duration-200 max-h-[90vh] overflow-y-auto">
        <button onClick={onClose} className="absolute top-4 right-4 p-2 border-2 border-black hover:bg-red-600 hover:text-white transition-colors">
          <X size={24} />
        </button>
        
        <div className="flex items-center gap-4 mb-8">
           <div className="w-16 h-16 bg-yellow-400 border-4 border-black flex items-center justify-center rotate-3 shrink-0">
             {/* We clone the element to modify props if needed, but here just rendering is fine. 
                 Using a wrapper div to constrain size */}
             <div className="scale-125">
                {item.icon}
             </div>
           </div>
           <div>
             <span className="text-xs font-black uppercase tracking-[0.2em] text-red-600">{item.cat}</span>
             <h2 className="text-3xl md:text-4xl font-black italic uppercase tracking-tighter">{item.name}</h2>
           </div>
        </div>

        <div className="space-y-6">
          <div>
            <h4 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-2">Detailed Specifications</h4>
            <p className="text-lg font-bold leading-relaxed">{item.details}</p>
          </div>
          
          <div className="grid grid-cols-2 gap-8 border-t-4 border-black pt-8">
            <div>
              <h4 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-1">Market Price</h4>
              <div className="text-4xl font-black italic text-red-600">${item.price.toLocaleString()}</div>
            </div>
            <div>
              <h4 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-1">Availability</h4>
              <div className="text-xl font-black italic uppercase tracking-tighter flex items-center gap-2">
                <CheckCircle2 size={20} className="text-green-600" /> Deployment Ready
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12">
          <SlantButton className="w-full text-xl py-4" onClick={handleAction}>
            {item.type === 'service' ? 'Hire Service' : 'Add to Deployment'}
          </SlantButton>
        </div>
      </div>
    </div>
  );
};

export default InfoModal;
