import React from 'react';
import SlantButton from './Button';
import { Page } from '../types';

interface FooterProps {
  setPage: (page: Page) => void;
}

const Footer: React.FC<FooterProps> = ({ setPage }) => (
  <footer className="bg-black text-white pt-24 pb-12 border-t-4 border-black">
    <div className="max-w-7xl mx-auto px-4">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
        <div className="col-span-2">
           <span className="text-5xl font-black italic tracking-tighter mb-8 block">LOCAL<span className="text-red-600">AI</span></span>
           <p className="text-slate-400 font-bold uppercase text-sm max-w-sm leading-relaxed">
             Deploying sovereign intelligence on business-owned hardware. No cloud. No compromise.
           </p>
        </div>
        <div>
           <h4 className="font-black uppercase italic tracking-widest text-sm mb-8 text-red-600 underline decoration-4 underline-offset-8">Access</h4>
           <ul className="space-y-4 font-black text-xs uppercase text-slate-500">
              <li onClick={() => setPage('about')} className="hover:text-white cursor-pointer">About</li>
              <li onClick={() => setPage('products')} className="hover:text-white cursor-pointer">Products</li>
              <li onClick={() => setPage('services')} className="hover:text-white cursor-pointer">Services</li>
              <li className="hover:text-white cursor-pointer">Hardware</li>
              <li className="hover:text-white cursor-pointer">Training</li>
           </ul>
        </div>
        <div>
           <h4 className="font-black uppercase italic tracking-widest text-sm mb-8 text-red-600 underline decoration-4 underline-offset-8">Support</h4>
           <div className="flex flex-col gap-4">
              <input type="email" placeholder="JOIN THE LIST" className="bg-zinc-900 border-2 border-zinc-800 p-4 font-black text-xs outline-none focus:border-red-600 uppercase" />
              <SlantButton className="w-full">Subscribe</SlantButton>
           </div>
        </div>
      </div>
      <div className="pt-10 border-t border-zinc-900 flex flex-col md:flex-row justify-between items-center text-[10px] font-black uppercase tracking-widest text-slate-700">
         <span>© 2024 LOCAL AI INFRASTRUCTURE. DATA IS SOVEREIGNTY.</span>
         <div className="flex gap-8 mt-6 md:mt-0">
            <span className="hover:text-white cursor-pointer">Privacy Protocol</span>
            <span className="hover:text-white cursor-pointer">Terms of Operation</span>
         </div>
      </div>
    </div>
  </footer>
);

export default Footer;
