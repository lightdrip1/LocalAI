import React from 'react';
import { Info } from 'lucide-react';
import { ProductItem } from '../types';
import SlantButton from '../components/Button';
import BrutalCard from '../components/BrutalCard';
import SectionHeading from '../components/SectionHeading';

interface CatalogViewProps {
  items: ProductItem[];
  title: string;
  tag: string;
  onAddToCart: (item: ProductItem) => void;
  onViewItem: (item: ProductItem) => void;
}

const CatalogView: React.FC<CatalogViewProps> = ({ items, title, tag, onAddToCart, onViewItem }) => {
  const categories = Array.from(new Set(items.map(i => i.cat)));

  return (
    <div className="py-20 bg-slate-50 animate-in slide-in-from-bottom-8 duration-500">
      <div className="max-w-7xl mx-auto px-4">
        <SectionHeading tag={tag} title={title} subtitle="Empower your facility with sovereign technical assets. Click any card for full details." />
        
        {categories.map(category => (
          <div key={category} className="mb-20">
            <h3 className="text-3xl font-black italic uppercase tracking-tighter mb-8 flex items-center gap-4 text-black">
              <span className="w-8 h-8 bg-red-600 border-2 border-black flex items-center justify-center text-white text-sm">/</span>
              {category}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {items.filter(i => i.cat === category).map(item => (
                <BrutalCard key={item.id} className="flex flex-col h-full" highlight={item.highlight} onClick={() => onViewItem(item)}>
                  <div className={`p-4 border-b-4 border-black flex justify-between items-center ${item.highlight ? 'bg-black text-white' : 'bg-yellow-400 text-black'}`}>
                    <span className="font-black uppercase italic text-xs tracking-widest">{item.cat}</span>
                    <Info size={16} />
                  </div>
                  <div className={`p-8 flex-grow flex flex-col ${item.highlight ? 'text-white' : 'text-black'}`}>
                    <h4 className="text-2xl font-black uppercase italic tracking-tighter mb-4">{item.name}</h4>
                    <p className="text-sm font-bold uppercase mb-8 flex-grow opacity-90">{item.desc}</p>
                    <div className="flex justify-between items-center mt-auto">
                      <div className="text-3xl font-black italic">${item.price.toLocaleString()}{item.id.includes('mnt') ? <span className="text-xs uppercase">/mo</span> : ''}</div>
                      <SlantButton 
                        variant={item.highlight ? "yellow" : "primary"} 
                        onClick={(e) => { e.stopPropagation(); onAddToCart(item); }}
                      >
                        {item.type === 'service' ? 'Hire' : 'Add'}
                      </SlantButton>
                    </div>
                  </div>
                </BrutalCard>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CatalogView;
