
import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  noMargin?: boolean;
}

export const Input: React.FC<InputProps> = ({ label, className, noMargin, ...props }) => {
  return (
    <div className={`flex flex-col w-full ${noMargin ? 'mb-0' : 'mb-5'}`}>
      {label && <label className="text-[10px] font-bold uppercase tracking-widest text-dark-gray mb-1.5">{label}</label>}
      <input 
        className={`w-full h-11 px-4 border border-gray-300 focus:border-black transition-colors duration-200 text-sm placeholder:text-gray-400 ${className}`}
        {...props}
      />
    </div>
  );
};
