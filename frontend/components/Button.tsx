
import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost' | 'action';
}

export const Button: React.FC<ButtonProps> = ({ children, variant = 'primary', className, ...props }) => {
  const baseStyles = "h-11 px-6 border border-black transition-all duration-200 text-[11px] tracking-[0.15em] font-bold uppercase flex items-center justify-center hover:shadow-md hover:scale-105";
  
  const variants = {
    primary: "bg-black text-white hover:bg-white hover:text-black",
    outline: "bg-white text-black hover:bg-black hover:text-white",
    ghost: "border-transparent text-gray-500 hover:text-black",
    action: "bg-white text-black hover:bg-[#d98a8a] hover:text-white hover:border-[#d98a8a]"
  };

  return (
    <button className={`${baseStyles} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};
