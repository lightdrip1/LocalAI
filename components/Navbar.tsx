import React from 'react';
import { ShoppingBag } from 'lucide-react';
import { Page, CartItem } from '../types';
import SlantButton from './Button';

interface NavbarProps {
  cart: CartItem[];
  setPage: (page: Page) => void;
  currentPage: Page;
  openCart: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ cart, setPage, currentPage, openCart }) => {
  const cartCount = cart.reduce((a, b) => a + b.qty, 0);

  return (
    <nav className="bg-white border-b-4 border-black sticky top-0 z-50 px-4 md:px-8 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center gap-1 cursor-pointer" onClick={() => setPage('home')}>
          <span className="text-3xl font-black italic tracking-tighter select-none">
            LOCAL<span className="text-red-600">AI</span>
          </span>
        </div>
        
        <div className="hidden md:flex items-center space-x-6 font-black uppercase italic tracking-tighter text-sm">
          <button onClick={() => setPage('home')} className={`hover:text-red-600 ${currentPage === 'home' ? 'text-red-600' : ''}`}>Home</button>
          <button onClick={() => setPage('about')} className={`hover:text-red-600 ${currentPage === 'about' ? 'text-red-600' : ''}`}>About</button>
          <button onClick={() => setPage('products')} className={`hover:text-red-600 ${currentPage === 'products' ? 'text-red-600' : ''}`}>Products</button>
          <button onClick={() => setPage('services')} className={`hover:text-red-600 ${currentPage === 'services' ? 'text-red-600' : ''}`}>Services</button>
          <SlantButton variant="black" className="py-1 px-6 text-xs" onClick={() => setPage('contact')}>Login</SlantButton>
        </div>

        <button onClick={openCart} className="relative p-2 border-2 border-black bg-white shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-yellow-400 transition-colors">
          <ShoppingBag size={20} />
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-600 text-white text-[10px] w-5 h-5 flex items-center justify-center font-bold border-2 border-black rounded-full">
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
