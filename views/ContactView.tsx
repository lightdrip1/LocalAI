import React from 'react';
import BrutalCard from '../components/BrutalCard';
import SectionHeading from '../components/SectionHeading';
import SlantButton from '../components/Button';

const ContactView: React.FC = () => (
  <div className="py-20 animate-in zoom-in-95 duration-500 bg-slate-50 min-h-[50vh] flex items-center">
     <div className="max-w-xl mx-auto px-4 w-full">
        <BrutalCard className="p-10">
           <SectionHeading title="System Login" />
           <div className="space-y-6">
              <div className="space-y-2">
                 <label className="text-xs font-black uppercase tracking-widest text-black">Employee Identity</label>
                 <input type="text" className="w-full p-4 border-4 border-black font-black outline-none focus:bg-yellow-50 text-black placeholder:text-slate-300" placeholder="HQ-USER-01" />
              </div>
              <div className="space-y-2">
                 <label className="text-xs font-black uppercase tracking-widest text-black">Authorization Key</label>
                 <input type="password" className="w-full p-4 border-4 border-black font-black outline-none focus:bg-yellow-50 text-black placeholder:text-slate-300" placeholder="••••••••" />
              </div>
              <SlantButton variant="black" className="w-full text-lg py-4">Authenticate</SlantButton>
           </div>
        </BrutalCard>
     </div>
  </div>
);

export default ContactView;
