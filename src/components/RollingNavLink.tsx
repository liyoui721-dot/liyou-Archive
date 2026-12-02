import React from 'react';

interface RollingNavLinkProps {
  href: string;
  label: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  className?: string;
  isDark?: boolean;
}

export default function RollingNavLink({
  href,
  label,
  onClick,
  className = '',
  isDark = false,
}: RollingNavLinkProps) {
  const chars = label.split('');

  return (
    <a
      href={href}
      onClick={onClick}
      className={`group flex items-center space-x-2 text-xs md:text-sm font-mono tracking-widest uppercase font-medium cursor-pointer ${
        isDark ? 'text-zinc-200' : 'text-black'
      } ${className}`}
    >
      {/* Radio Dot Indicator */}
      <span
        className={`w-2 h-2 rounded-full border transition-colors inline-block shrink-0 ${
          isDark
            ? 'border-white/50 group-hover:border-accent group-hover:bg-accent'
            : 'border-black/50 group-hover:border-accent-strong group-hover:bg-accent-strong'
        }`}
      />

      {/* Rolling Text */}
      <span className="relative inline-flex items-center overflow-hidden h-[1.15em] leading-none">
        {chars.map((char, index) => (
          <span
            key={index}
            className="relative inline-block overflow-hidden h-[1.15em] leading-none align-middle"
          >
            {/* Original Character */}
            <span
              className={`block transition-transform duration-300 ease-out group-hover:-translate-y-full ${
                isDark ? 'text-zinc-200' : 'text-black'
              }`}
              style={{ transitionDelay: `${index * 20}ms` }}
            >
              {char === ' ' ? '\u00A0' : char}
            </span>
            {/* Incoming Character from below */}
            <span
              className={`absolute inset-0 block transition-transform duration-300 ease-out translate-y-full group-hover:translate-y-0 ${
                isDark ? 'text-accent-light' : 'text-accent-strong'
              }`}
              style={{ transitionDelay: `${index * 20}ms` }}
            >
              {char === ' ' ? '\u00A0' : char}
            </span>
          </span>
        ))}
      </span>
    </a>
  );
}
