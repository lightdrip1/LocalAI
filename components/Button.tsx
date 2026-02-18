import React, { ReactNode } from 'react';

type Variant = 'primary' | 'secondary' | 'black' | 'yellow';

interface ButtonProps {
  children: ReactNode;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  variant?: Variant;
  className?: string;
  disabled?: boolean;
}

const SlantButton: React.FC<ButtonProps> = ({ 
  children, 
  onClick, 
  variant = "primary", 
  className = "", 
  disabled = false 
}) => {
  const variants = {
    primary: "bg-red-600 text-white hover:bg-red-50 hover:text-black border-black",
    secondary: "bg-white text-black hover:bg-slate-100 border-black",
    black: "bg-black text-white hover:bg-zinc-800 border-black",
    yellow: "bg-yellow-400 text-black hover:bg-yellow-300 border-black",
  };
  
  return (
    <button 
      onClick={(e) => {
        if (!disabled && onClick) {
          e.stopPropagation();
          onClick(e);
        }
      }} 
      disabled={disabled} 
      className={`
        relative px-6 py-2.5 
        font-black uppercase italic tracking-tighter 
        border-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] 
        active:shadow-none active:translate-x-1 active:translate-y-1 
        transition-all flex items-center justify-center gap-2 
        transform -skew-x-12 
        disabled:opacity-50 disabled:cursor-not-allowed
        ${variants[variant]} ${className}
      `}
    >
      <span className="transform skew-x-12 flex items-center gap-2">{children}</span>
    </button>
  );
};

export default SlantButton;
