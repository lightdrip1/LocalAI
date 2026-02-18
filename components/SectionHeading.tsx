import React from 'react';

interface SectionHeadingProps {
  tag?: string;
  title: string;
  subtitle?: string;
  light?: boolean;
}

const SectionHeading: React.FC<SectionHeadingProps> = ({ tag, title, subtitle, light = false }) => (
  <div className="mb-12 text-center">
    {tag && (
      <span className="inline-block px-4 py-1 bg-black text-white text-[10px] font-black uppercase tracking-widest border-2 border-black mb-4 transform -rotate-2">
        {tag}
      </span>
    )}
    <h2 className={`text-4xl md:text-6xl font-black italic uppercase tracking-tighter mb-4 ${light ? 'text-white' : 'text-black'} drop-shadow-[2px_2px_0px_rgba(255,255,255,1)]`}>
      {title}
    </h2>
    {subtitle && <p className={`max-w-2xl mx-auto font-bold uppercase text-xs tracking-wide ${light ? 'text-slate-300' : 'text-slate-800'}`}>{subtitle}</p>}
  </div>
);

export default SectionHeading;
