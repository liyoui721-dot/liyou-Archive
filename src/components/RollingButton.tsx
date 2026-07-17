import { motion } from 'motion/react';
import { ReactNode } from 'react';

interface RollingButtonProps {
  children: string;
  onClick?: () => void;
  href?: string;
  className?: string;
  icon?: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  id?: string;
  type?: 'button' | 'submit' | 'reset';
}

export default function RollingButton({
  children,
  onClick,
  href,
  className = '',
  icon,
  variant = 'primary',
  id,
  type = 'button'
}: RollingButtonProps) {
  // Split children text into characters
  const chars = children.split('');

  // Styling based on variant
  const baseStyles = "relative inline-flex items-center justify-center overflow-hidden font-mono text-sm tracking-widest uppercase transition-all duration-300 rounded-full group select-none";
  
  const variantStyles = {
    primary: "px-5 py-2 bg-orange-500 text-black font-black hover:bg-orange-400 border border-orange-500 hover:shadow-[0_0_12px_rgba(249,115,22,0.3)]",
    secondary: "px-5 py-2 bg-zinc-900/80 hover:bg-zinc-800 text-white border border-white/10 hover:border-white/20",
    outline: "px-5 py-2 bg-transparent text-white border border-white/20 hover:border-orange-500/30 hover:text-orange-400",
    ghost: "px-3.5 py-1.5 bg-transparent text-zinc-400 hover:text-white"
  };

  const buttonContent = (
    <>
      {/* Background glow or sliding highlight */}
      <span className="absolute inset-0 w-full h-full bg-white/[0.08] translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
      
      {/* Letter-by-letter roll effect container */}
      <span className="relative flex items-center">
        {chars.map((char, index) => (
          <span 
            key={index} 
            className="relative inline-block overflow-hidden h-[1.3em] leading-none"
            style={{ verticalAlign: 'middle' }}
          >
            {/* Standard letter */}
            <span 
              className="inline-block transition-transform duration-500 ease-out group-hover:-translate-y-full"
              style={{ 
                transitionDelay: `${index * 15}ms`
              }}
            >
              {char === ' ' ? '\u00A0' : char}
            </span>
            {/* Incoming rolled letter from bottom */}
            <span 
              className="absolute left-0 top-0 inline-block transition-transform duration-500 ease-out translate-y-full group-hover:translate-y-0 opacity-0 group-hover:opacity-100"
              style={{ 
                transitionDelay: `${index * 15}ms`
              }}
            >
              {char === ' ' ? '\u00A0' : char}
            </span>
          </span>
        ))}
      </span>

      {/* Optional icon block */}
      {icon && (
        <span className="relative ml-2.5 flex items-center transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
          {icon}
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <a
        id={id}
        href={href}
        className={`${baseStyles} ${variantStyles[variant]} ${className}`}
      >
        {buttonContent}
      </a>
    );
  }

  return (
    <button
      id={id}
      type={type}
      onClick={onClick}
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
    >
      {buttonContent}
    </button>
  );
}
