import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#about', label: 'About' },
    { href: '#services', label: 'Services' },
    { href: '#resources', label: 'Free Resources' },
    { href: '#blog', label: 'Blog' },
    { href: '#portfolio', label: 'Results' },
    { href: '#contact', label: 'Contact' }
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsMobileMenuOpen(false);
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-black/90 backdrop-blur-md shadow-lg border-b border-purple-500/20' : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4 py-4">
        {/* Logo - Separate from navigation */}
        <div className="absolute left-4 top-6 z-10">
          <div className="text-center">
            {/* Main Logo Text */}
            <div className="text-2xl font-cinzel-decorative tracking-[0.2em] font-normal mt-2">
              <span className="text-purple-400 glow-text">ACTIVE AURA</span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between">
          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8 ml-80">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollToSection(link.href)}
                className="relative text-purple-300 hover:text-purple-100 font-medium transition-all duration-500 transform hover:scale-110 hover:-translate-y-1 group"
              >
                <span className="relative z-10">{link.label}</span>
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-purple-400/20 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 -m-2"></div>
                <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-500 to-purple-300 group-hover:w-full transition-all duration-500"></div>
              </button>
            ))}
          </nav>

          {/* CTA Button */}
          <button 
            onClick={() => scrollToSection('#contact')}
            className="hidden md:block border-2 border-purple-400 text-purple-400 px-6 py-2 rounded-lg font-semibold hover:text-white hover:border-white hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 ml-4 animate-pulse"
          >
            Book Free Consultation
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-white"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-purple-500/20">
            <nav className="flex flex-col space-y-3 mt-4">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollToSection(link.href)}
                  className="text-white hover:text-purple-400 transition-colors duration-300 font-medium text-left"
                >
                  {link.label}
                </button>
              ))}
              <button 
                onClick={() => scrollToSection('#contact')}
                className="border-2 border-purple-400 text-purple-400 px-6 py-2 rounded-full font-semibold hover:text-white hover:border-white hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 mt-4 self-start animate-pulse"
              >
                Book Free Consultation
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;