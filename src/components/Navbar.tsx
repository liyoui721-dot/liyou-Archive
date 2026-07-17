import { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import RollingButton from './RollingButton';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: '首页', href: '#home' },
    { label: '历程', href: '#experience' },
    { label: '作品', href: '#projects' },
    { label: '优势', href: '#advantages' },
    { label: '实验室', href: '#lab' },
    { label: '合作', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#050508]/80 backdrop-blur-md border-b border-white/5 py-4'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-[1700px] mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="flex items-center space-x-2 group">
          <div className="w-8 h-8 rounded-lg bg-orange-500 flex items-center justify-center font-bold text-black text-sm tracking-tighter group-hover:rotate-12 transition-transform duration-300">
            YW
          </div>
          <span className="font-display font-bold text-lg tracking-wider text-white group-hover:text-orange-400 transition-colors duration-300">
            YIWEN.LAB
          </span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-10">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-sans text-xs text-zinc-400 hover:text-white uppercase tracking-widest transition-colors duration-300 relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-orange-500 hover:after:w-full after:transition-all after:duration-300"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Action Button */}
        <div className="hidden md:block">
          <RollingButton
            href="#contact"
            variant="outline"
            className="rounded-full"
            icon={<ArrowUpRight className="w-3.5 h-3.5 text-orange-500" />}
          >
            COLLABORATE
          </RollingButton>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-zinc-400 hover:text-white focus:outline-none"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-[#050508]/95 backdrop-blur-xl border-b border-white/5 py-6 px-6 flex flex-col space-y-4 animate-fadeIn">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="font-sans text-sm text-zinc-400 hover:text-white uppercase tracking-widest py-2 transition-colors duration-300"
            >
              {item.label}
            </a>
          ))}
          <RollingButton
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            variant="primary"
            className="w-full rounded-full"
            icon={<ArrowUpRight className="w-3.5 h-3.5" />}
          >
            COLLABORATE
          </RollingButton>
        </div>
      )}
    </nav>
  );
}
