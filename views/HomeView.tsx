import React from 'react';
import { MessageSquare, Award, ArrowRight, Star, Terminal } from 'lucide-react';
import { ProductItem } from '../types';
import SlantButton from '../components/Button';
import BrutalCard from '../components/BrutalCard';
import SectionHeading from '../components/SectionHeading';
import ModelSlideshow from '../components/ModelSlideshow';
import { PRODUCT_LIST } from '../constants';

interface HomeViewProps {
  setPage: (page: any) => void;
  onAddToCart: (item: ProductItem) => void;
  onViewItem: (item: ProductItem) => void;
}

const HomeView: React.FC<HomeViewProps> = ({ setPage, onAddToCart, onViewItem }) => {
  const promoItem = PRODUCT_LIST.find(p => p.id === 'promo-vps-setup');

  return (
    <div className="animate-in fade-in duration-500">
      {/* Hero Section */}
      <section className="relative bg-white border-b-[4px] border-black py-20 overflow-hidden">
        <div className="absolute inset-0" style={{ backgroundColor: '#ffffff', backgroundImage: 'radial-gradient(circle, #dc2626 2px, transparent 2.5px)', backgroundSize: '20px 20px' }}></div>
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative z-10 text-center lg:text-left">
            <h1 className="text-6xl md:text-8xl font-black italic uppercase tracking-tighter leading-[0.85] text-white drop-shadow-[6px_6px_0px_rgba(0,0,0,1)] mb-6">
              <span style={{ textShadow: '2px 2px 0 #000, -2px -2px 0 #000, 2px -2px 0 #000, -2px 2px 0 #000, 2px 0 0 #000, -2px 0 0 #000, 0 2px 0 #000, 0 -2px 0 #000' }}>OWN YOUR</span> <br />
              <span className="text-red-600">INTELLIGENCE</span>
            </h1>
            <p className="text-xl md:text-2xl font-black text-black mb-10 max-w-xl leading-snug uppercase italic">
              Local, Private, Powerful AI. Self-hosted agents that put you back in control.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <SlantButton onClick={() => setPage('products')} className="text-xl px-10">Get Products</SlantButton>
              <SlantButton variant="secondary" onClick={() => setPage('services')} className="text-xl px-10">Hire Services</SlantButton>
            </div>
          </div>
          
          <div className="relative flex justify-center items-center">
             <div className="relative w-80 h-80 md:w-[500px] md:h-[500px] animate-bounce-slow">
                <div className="absolute inset-0 bg-white border-4 border-black shadow-[15px_15px_0px_0px_rgba(0,0,0,1)] transform rotate-3"></div>
                <div className="absolute inset-4 flex items-center justify-center bg-white border-2 border-black overflow-hidden group shadow-inner">
                   <ModelSlideshow />
                   <div className="absolute bottom-4 left-4 right-4 bg-black text-white p-2 text-center font-black italic tracking-tighter uppercase text-xs z-20">
                      SOVEREIGN LLM SUPPORT
                   </div>
                </div>
                <div className="absolute -top-10 -left-10 w-20 h-20 bg-red-600 border-4 border-black transform rotate-12 flex items-center justify-center text-white font-black italic text-3xl shadow-[4px_4px_0px_black] z-30">!</div>
                <div className="absolute -bottom-10 -right-10 w-28 h-28 bg-yellow-400 border-4 border-black transform -rotate-6 flex items-center justify-center text-black font-black italic uppercase text-center text-xs leading-none p-2 shadow-[4px_4px_0px_black] z-30">100% PRIVATE HARDWARE</div>
             </div>
          </div>
        </div>
      </section>

      {/* PROMOTIONAL OFFER */}
      {promoItem && (
        <section className="bg-red-600 text-white border-b-[4px] border-black py-12 relative overflow-hidden group cursor-pointer" onClick={() => onViewItem(promoItem)}>
           <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/diagmonds-light.png')] opacity-20"></div>
           <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-8 relative z-10">
              <div className="flex items-center gap-6">
                 <div className="w-20 h-20 bg-black border-4 border-white flex items-center justify-center shadow-[4px_4px_0px_black] transform -rotate-3 group-hover:rotate-3 transition-transform">
                    <Terminal size={40} className="text-green-400" />
                 </div>
                 <div>
                    <div className="bg-yellow-400 text-black text-xs font-black uppercase px-2 py-1 inline-block mb-2 border-2 border-black transform -skew-x-12">
                       Limited Time Offer
                    </div>
                    <h3 className="text-3xl md:text-4xl font-black italic uppercase tracking-tighter leading-none mb-1">
                       OpenClaw VPS Setup
                    </h3>
                    <p className="font-bold uppercase opacity-90 text-sm md:text-base">
                       Professional Installation + <span className="underline decoration-2 underline-offset-4">1 Week Dedicated Support</span>
                    </p>
                 </div>
              </div>
              
              <div className="flex items-center gap-6">
                 <div className="text-right hidden md:block">
                    <div className="text-lg font-bold line-through opacity-60 decoration-4 decoration-black">$450</div>
                    <div className="text-5xl font-black italic tracking-tighter text-yellow-400 drop-shadow-[4px_4px_0px_rgba(0,0,0,1)]">$99</div>
                 </div>
                 <div className="text-5xl font-black italic tracking-tighter text-yellow-400 drop-shadow-[4px_4px_0px_rgba(0,0,0,1)] md:hidden">$99</div>
                 
                 <SlantButton 
                    variant="yellow" 
                    className="text-xl px-8 py-4 shadow-[8px_8px_0px_black]"
                    onClick={(e) => { e.stopPropagation(); onAddToCart(promoItem); }}
                 >
                    Claim Offer
                 </SlantButton>
              </div>
           </div>
        </section>
      )}

      {/* AI Agents Section */}
      <section className="py-24 bg-slate-50 border-b-[4px] border-black">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading tag="Digital Workforce" title="AI Agents" subtitle="Scale your operations with autonomous local agents. Click for details." />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PRODUCT_LIST.filter(p => p.cat === 'AI Agents').map(p => (
              <BrutalCard key={p.id} className="p-8 flex flex-col items-center text-center" onClick={() => onViewItem(p)}>
                 <div className="w-16 h-16 mb-6 flex items-center justify-center bg-red-600 text-white border-4 border-black shadow-[4px_4px_0px_black]">
                    <MessageSquare size={32} />
                 </div>
                 <h3 className="text-2xl font-black italic uppercase tracking-tighter mb-2 text-black">{p.name}</h3>
                 <p className="text-sm font-bold text-black uppercase mb-6 opacity-75">{p.desc}</p>
                 <div className="text-3xl font-black italic mb-6 text-red-600">${p.price.toLocaleString()}</div>
                 <SlantButton onClick={(e) => { e.stopPropagation(); onAddToCart(p); }} className="w-full">Initialize Agent</SlantButton>
              </BrutalCard>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Packs */}
      <section className="py-24 bg-white border-b-[4px] border-black">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading tag="Executive" title="Fast-Track Success" subtitle="Ready-to-deploy systems for immediate impact." />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PRODUCT_LIST.filter(p => p.cat === 'Executive').map(p => (
              <BrutalCard key={p.id} highlight={p.highlight} className="p-8 flex flex-col items-center text-center" onClick={() => onViewItem(p)}>
                 <div className={`w-16 h-16 mb-6 flex items-center justify-center border-4 border-black shadow-[4px_4px_0px_black] rotate-3 ${p.highlight ? 'bg-yellow-400 text-black' : 'bg-red-600 text-white'}`}>
                    <Award size={32} />
                 </div>
                 <h3 className={`text-2xl font-black italic uppercase tracking-tighter mb-2 ${p.highlight ? 'text-white' : 'text-black'}`}>{p.name}</h3>
                 <p className={`text-sm font-bold uppercase mb-6 ${p.highlight ? 'text-white/90' : 'text-black/80'}`}>{p.desc}</p>
                 <div className={`text-3xl font-black italic mb-6 ${p.highlight ? 'text-yellow-400 drop-shadow-[2px_2px_0px_rgba(0,0,0,1)]' : 'text-red-600'}`}>${p.price.toLocaleString()}</div>
                 <SlantButton 
                    variant={p.highlight ? "yellow" : "primary"} 
                    onClick={(e) => { e.stopPropagation(); onAddToCart(p); }} 
                    className="w-full"
                  >
                    Secure Package
                  </SlantButton>
              </BrutalCard>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomeView;
