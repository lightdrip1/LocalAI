import React, { useState } from 'react';
import { ShieldCheck, Zap, Globe } from 'lucide-react';
import { Page, CartItem, ProductItem } from './types';
import { PRODUCT_LIST, SERVICE_LIST } from './constants';

import Navbar from './components/Navbar';
import HomeView from './views/HomeView';
import CatalogView from './views/CatalogView';
import ContactView from './views/ContactView';
import AboutView from './views/AboutView';
import CartSidebar from './components/CartSidebar';
import InfoModal from './components/InfoModal';
import Footer from './components/Footer';

export default function App() {
  const [page, setPage] = useState<Page>('home'); 
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<ProductItem | null>(null);

  const addToCart = (item: ProductItem) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) return prev.map(i => i.id === item.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...item, qty: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQty = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(0, item.qty + delta);
        return newQty === 0 ? null : { ...item, qty: newQty };
      }
      return item;
    }).filter(Boolean) as CartItem[]);
  };

  const clearCart = () => {
    setCart([]);
  };

  return (
    <div className="min-h-screen bg-white text-black font-sans selection:bg-yellow-400 selection:text-black flex flex-col">
      <Navbar 
        cart={cart} 
        setPage={setPage} 
        currentPage={page} 
        openCart={() => setIsCartOpen(true)} 
      />
      
      <main className="flex-grow">
        {page === 'home' && (
          <HomeView 
            setPage={setPage} 
            onAddToCart={addToCart} 
            onViewItem={setSelectedItem} 
          />
        )}
        {page === 'products' && (
          <CatalogView 
            items={PRODUCT_LIST} 
            title="Local Hardware Install" 
            tag="Inventory" 
            onAddToCart={addToCart} 
            onViewItem={setSelectedItem} 
          />
        )}
        {page === 'services' && (
          <CatalogView 
            items={SERVICE_LIST} 
            title="Expert Services" 
            tag="The Bureau" 
            onAddToCart={addToCart} 
            onViewItem={setSelectedItem} 
          />
        )}
        {page === 'contact' && <ContactView />}
        {page === 'about' && <AboutView />}
      </main>

      {/* Trust Bar */}
      <section className="bg-yellow-400 border-y-4 border-black py-12 overflow-hidden">
         <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-around items-center gap-12">
            {[
              { icon: <ShieldCheck size={40} />, t: "100% Private", d: "Data stays on-premise." },
              { icon: <Zap size={40} />, t: "Latency Zero", d: "Local speed inference." },
              { icon: <Globe size={40} />, t: "Open Source", d: "No vendor lock-in." }
            ].map((b, i) => (
              <div key={i} className="flex items-center gap-5 group">
                <div className="p-3 bg-white border-4 border-black shadow-[4px_4px_0px_black] group-hover:bg-red-600 group-hover:text-white transition-colors">
                  {b.icon}
                </div>
                <div>
                  <h4 className="font-black uppercase italic tracking-tighter text-xl leading-none">{b.t}</h4>
                  <p className="text-[10px] font-black uppercase tracking-widest text-black/70">{b.d}</p>
                </div>
              </div>
            ))}
         </div>
      </section>

      <Footer setPage={setPage} />

      {/* Overlays */}
      <InfoModal 
        item={selectedItem} 
        onClose={() => setSelectedItem(null)} 
        onAddToCart={addToCart} 
      />

      <CartSidebar 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQty={updateQty}
        onClearCart={clearCart}
      />
    </div>
  );
}
