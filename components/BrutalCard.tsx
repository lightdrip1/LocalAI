import React, { ReactNode } from 'react';

interface BrutalCardProps {
  children: ReactNode;
  className?: string;
  highlight?: boolean;
  onClick?: () => void;
}

const BrutalCard: React.FC<BrutalCardProps> = ({ 
  children, 
  className = "", 
  highlight = false, 
  onClick 
}) => (
  <div 
    onClick={onClick}
    className={`
      ${highlight ? 'bg-red-600' : 'bg-white'} 
      border-[4px] border-black 
      shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] 
      transition-transform duration-200
      hover:-translate-y-1 hover:-translate-x-1 hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] 
      cursor-pointer 
      ${className}
    `}
  >
    {children}
  </div>
);

export default BrutalCard;
