import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import RollingNavLink from './RollingNavLink';

interface NavbarProps {
  onBrandClick?: () => void;
  onNavigate?: (sectionId: string) => void;
}

export default function Navbar({ onBrandClick, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const intro = document.getElementById('experience');
      setScrolled(intro ? intro.getBoundingClientRect().top <= 70 : window.scrollY > 150);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const navItems = [
    { label: 'ABOUT', href: '#experience', id: 'experience' },
    { label: 'WORKS', href: '#projects', id: 'projects' },
    { label: 'LAB', href: '#lab', id: 'lab' },
    { label: 'CONTACT', href: '#contact', id: 'contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 transform ${
        scrolled
          ? 'translate-y-0 bg-black border-b border-white/10 py-3.5 opacity-100 shadow-2xl'
          : '-translate-y-full opacity-0 pointer-events-none'
      }`}
    >
      <div className="max-w-[1750px] mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo / Brand Name - Dark Mode Inverted */}
        <a 
          href="#home" 
          onClick={(e) => {
            e.preventDefault();
            if (onBrandClick) {
              onBrandClick();
            }
          }}
          className="flex flex-col md:flex-row md:items-baseline md:space-x-4 origin-left scale-[1.1] sm:scale-[1.2] transform my-0.5 group cursor-pointer"
        >
          <span className="font-black text-2xl md:text-3xl tracking-tight uppercase text-white font-display font-extrabold group-hover:text-accent transition-colors">
            YIWEN
          </span>
          <span className="text-[10px] md:text-xs font-mono tracking-widest text-zinc-400 uppercase font-medium">
            AI EXPERIENCE DESIGNER
          </span>
        </a>

        {/* Desktop Navigation - Dark Mode Inverted with Rolling Text */}
        <div className="hidden lg:flex items-center space-x-8">
          {navItems.map((item) => (
            <RollingNavLink
              key={item.href}
              href={item.href}
              label={item.label}
              isDark={true}
              onClick={(e) => {
                if (onNavigate) {
                  e?.preventDefault?.();
                  onNavigate(item.id);
                }
              }}
            />
          ))}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-white hover:text-accent focus:outline-none"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-black border-b border-white/10 py-6 px-6 flex flex-col space-y-4 shadow-2xl animate-fadeIn">
          {navItems.map((item) => (
            <RollingNavLink
              key={item.href}
              href={item.href}
              label={item.label}
              isDark={true}
              onClick={(e) => {
                setMobileMenuOpen(false);
                if (onNavigate) {
                  e?.preventDefault?.();
                  onNavigate(item.id);
                }
              }}
            />
          ))}
        </div>
      )}
    </nav>
  );
}
